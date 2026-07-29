import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';
import { createClient } from '@supabase/supabase-js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const trackedSourcesPath = path.resolve(__dirname, '../tracked_sources.json');
const backupDir = path.resolve(__dirname, '../.github', 'tracker-backups');
const processedHashesPath = path.resolve(__dirname, '../.github', 'processed-hashes.json');

function loadJson(filePath, fallback) {
  try {
    const raw = readFileSync(filePath, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    return fallback;
  }
}

function saveJson(filePath, data) {
  mkdirSync(path.dirname(filePath), { recursive: true });
  writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

function hashString(value) {
  return crypto.createHash('sha256').update(value).digest('hex');
}

async function fetchPage(url) {
  const response = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (compatible; PhD-Trac/1.0; +https://github.com/)' 
    }
  });
  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.status}`);
  }
  return response.text();
}

function parseJobLinksFromHtml(html, sourceUrl) {
  const regex = /href=["']([^"'#]+)["']/gi;
  const matches = [];
  let match;
  while ((match = regex.exec(html))) {
    const href = match[1];
    if (href.includes('phd') || href.includes('doctoral') || href.includes('graduate') || href.includes('research')) {
      const normalized = href.startsWith('http') ? href : new URL(href, sourceUrl).href;
      if (normalized.startsWith('http')) {
        matches.push(normalized);
      }
    }
  }
  return [...new Set(matches)];
}

function detectNicheMatch(text, niches) {
  const lowered = text.toLowerCase();
  return niches.some((niche) => lowered.includes(niche.toLowerCase()));
}

async function main() {
  const sources = loadJson(trackedSourcesPath, null);
  if (!sources) {
    console.error('Missing tracked_sources.json');
    process.exit(1);
  }

  const hashes = loadJson(processedHashesPath, []);
  const newItems = [];

  for (const uni of sources.universities) {
    try {
      const html = await fetchPage(uni.portal_url);
      const links = parseJobLinksFromHtml(html, uni.portal_url);
      for (const link of links) {
        const idHash = hashString(`${uni.name}::${link}`);
        if (hashes.includes(idHash)) continue;

        const snippet = `${uni.name} ${uni.portal_url} ${link}`;
        if (!detectNicheMatch(snippet, sources.niches)) continue;

        hashes.push(idHash);
        newItems.push({
          id: `daily-${Date.now()}-${newItems.length}`,
          title: `PhD Opportunity at ${uni.name}`,
          university: uni.name,
          country: uni.country,
          portalUrl: link,
          detectedAt: new Date().toISOString(),
          summary: `Detected via daily tracker for ${uni.name}.`,
          source: uni.portal_url,
          nicheMatches: sources.niches.filter((n) => snippet.toLowerCase().includes(n.toLowerCase())),
        });
      }
    } catch (err) {
      console.warn(`Skipping ${uni.name} due to fetch error: ${err.message}`);
    }
  }

  if (newItems.length > 0) {
    saveJson(processedHashesPath, hashes);
    if (!existsSync(backupDir)) mkdirSync(backupDir, { recursive: true });
    const fileName = `daily-vacancies-${new Date().toISOString().slice(0,10)}.json`;
    saveJson(path.join(backupDir, fileName), newItems);
    console.log(`Tracker found ${newItems.length} new items and wrote ${fileName}`);

    // Optional: persist to Supabase if credentials are available
    const supabaseUrl = process.env.SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_KEY;
    if (supabaseUrl && supabaseKey) {
      try {
        const supabase = createClient(supabaseUrl, supabaseKey);
        // Map items to a simple DB shape; assumes a `vacancies` table exists
        const rows = newItems.map((it) => ({
          external_id: it.id,
          title: it.title,
          university: it.university,
          country: it.country,
          portal_url: it.portalUrl,
          detected_at: it.detectedAt,
          summary: it.summary,
          source: it.source,
          niche_matches: it.nicheMatches,
        }));
        const { data, error } = await supabase.from('vacancies').insert(rows).select();
        if (error) {
          console.warn('Supabase insert error:', error.message || error);
        } else {
          console.log(`Inserted ${data.length} rows into Supabase vacancies table.`);
        }
      } catch (err) {
        console.warn('Supabase persistence failed:', err.message || err);
      }
    }

    // Optional: send a digest email via Resend if API key + admin email provided
    const resendApiKey = process.env.RESEND_API_KEY;
    const adminEmail = process.env.ADMIN_EMAIL;
    if (resendApiKey && adminEmail) {
      try {
        const html = `
          <h2>Daily PhD Vacancies (${newItems.length})</h2>
          <ul>
            ${newItems
              .map(
                (it) =>
                  `<li><a href="${it.portalUrl}" target="_blank">${it.title} — ${it.university}</a> (${it.nicheMatches.join(', ')})</li>`
              )
              .join('')}
          </ul>
        `;

        // Use Resend HTTP API directly to avoid an extra npm dependency
        const resp = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${resendApiKey}`,
          },
          body: JSON.stringify({
            from: 'PhD Tracker <no-reply@phd-tracker.example>',
            to: [adminEmail],
            subject: `Daily PhD Vacancies - ${new Date().toISOString().slice(0,10)}`,
            html,
          }),
        });

        if (!resp.ok) {
          const txt = await resp.text();
          console.warn('Resend API returned non-OK:', resp.status, txt);
        } else {
          console.log('Digest email sent via Resend to', adminEmail);
        }
      } catch (err) {
        console.warn('Resend email send failed:', err.message || err);
      }
    }
  } else {
    saveJson(processedHashesPath, hashes);
    console.log('No new vacancies found in this run.');
  }
}

main().catch((err) => {
  console.error('Daily tracker failed:', err);
  process.exit(1);
});
