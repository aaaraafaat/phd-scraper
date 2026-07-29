# PROJECT PLAN: Global PhD Application Tracker & Intelligence System

## Executive Overview & Design Philosophy
A lean, zero-cost, privacy-first platform designed to help doctoral candidates discover, track, and secure niche PhD opportunities worldwide (such as Aviation Human Factors, Space Astronomy, Human-AI Interaction, and Autonomous Systems).

### Core Operating Principles
* **Zero-Server Storage:** Candidate CV details, local folder blueprints, and notes remain on the user's local machine (`localStorage`) or personal Google Drive. No PDFs, certificates, or LORs are uploaded to third-party servers.
* **$0 Operational Cost:** Strictly operates within the free tiers of Vercel, Supabase, Google Gemini API, GitHub Actions, and Resend.
* **Proactive Intelligence Over Passive Tracking:** Focuses on tracking newly approved grant funding and active supervisor recruitment rather than manual application micromanagement.

---

## Technical Architecture & Free Stack Model

| Layer | Technology | Free Tier Limit | Role in System |
| :--- | :--- | :--- | :--- |
| **Hosting & CI/CD** | Vercel + GitHub | 100 GB Bandwidth | Serves React frontend and serverless Express routes |
| **Database & Auth** | Supabase (PostgreSQL) | 500 MB DB / 50k MAU | Stores tracked job listings, user alert settings, and grant logs |
| **Cron Automation** | GitHub Actions | 2,000 mins/month | Triggers daily midnight scraping and email generation |
| **Email Delivery** | Resend API | 3,000 emails/month | Dispatches daily personalized niche PhD vacancy digests |
| **AI Processing** | Google Gemini 2.5 Flash | 15 RPM / 1,500 RPD | Extracts research metadata, ranks papers, and parses grant feeds |
| **Local Storage** | Browser `localStorage` | Client-Side | Preserves user application statuses and folder blueprints |

---

## Core System Modules

### Module 1: Universal PhD Aggregator & Niche Search Engine
* **Multi-Source Scraping:** Ingests PhD job postings from university portals, RSS feeds, specialized academic boards, and web search engines.
* **Niche Semantic Filter:** Uses Gemini 2.5 Flash to evaluate search snippets against candidate target keywords (e.g., *"Aviation Human Factors"*, *"Space Astronomy"*, *"Cognitive Ergonomics"*) and discards non-PhD or irrelevant posts.
* **Config-Driven Sources:** Fully configurable via `tracked_sources.json` to allow easy addition of new university career pages and portals.

### Module 2: Daily Niche Vacancy Tracker & Automated Email Digest
* **Automated Cron Workflow:** Executes once daily via GitHub Actions (`.github/workflows/daily_tracker.yml`).
* **Deduplication:** Hashes job posting titles/URLs and verifies against Supabase/`localStorage` to prevent duplicate alerts.
* **Personalized Digest:** Dispatches a structured summary of newly discovered vacancies directly to the candidate's inbox via Resend API.

### Module 3: Supervisor & Grant Funding Intelligence Engine
* **Top 5 Publication Evaluator:** Fetches and ranks the top 5 papers for a target supervisor based on publication recency and citation count, highlighting their latest work.
* **Grant News Feed:** Scans public award databases (NSF, UKRI, Horizon Europe, university press releases) for recently approved research grants and funding amounts.
* **One-Click Cold Outreach Draft:** Generates customized cold emails referencing newly secured grant projects and research papers.

### Module 4: Dynamic Timeline Calculator & Local Blueprint Generator
* **Reverse Deadline Milestone Calculator:** Computes critical action dates backward from target submission deadlines ($T - 90$ days for paper review, $T - 60$ days for supervisor outreach, $T - 14$ days for final package assembly).
* **Local Directory Blueprint:** Displays a standardized folder structure for the user to create on their desktop or Google Drive (e.g., `ETH_Zurich_Human_Factors_2027/`), instructing them where to store LORs, transcripts, and SOP drafts locally.

### Module 5: Automated Candidate Eligibility Matcher
* **Metrics Audit:** Compares candidate metrics (GPA, degree level, publication count, IELTS/TOEFL scores) against extracted posting requirements.
* **Gap Analysis:** Outputs an instant evaluation (**Eligible**, **Marginal**, or **Ineligible**) along with actionable suggestions to bridge missing prerequisites in the SOP.

---

## System Configuration Schemas

### `tracked_sources.json`
Located in the project root to allow effortless updates without changing backend code:
```json
{
  "niches": [
    "Aviation Human Factors PhD",
    "Space Astronomy doctoral fellowship",
    "Human-AI Interaction autonomous systems",
    "Cognitive Ergonomics pilot training"
  ],
  "universities": [
    {
      "name": "ETH Zurich",
      "portal_url": "[https://jobs.ethz.ch/](https://jobs.ethz.ch/)",
      "country": "Switzerland"
    },
    {
      "name": "Cranfield University",
      "portal_url": "[https://www.cranfield.ac.uk/research/phd-conditions](https://www.cranfield.ac.uk/research/phd-conditions)",
      "country": "United Kingdom"
    }
  ],
  "grant_portals": [
    {
      "agency": "NSF Award Search",
      "url": "[https://www.nsf.gov/awardsearch/](https://www.nsf.gov/awardsearch/)",
      "category": "Aerospace & Human Factors"
    },
    {
      "agency": "EU Horizon Europe",
      "url": "[https://ec.europa.eu/info/funding-tenders/opportunities/portal/](https://ec.europa.eu/info/funding-tenders/opportunities/portal/)",
      "category": "Space & Defense"
    }
  ]
}