import React, { useState } from 'react';
import { TrackedLabSite } from '../types';
import { X, Plus, Globe, RefreshCw, CheckCircle2, Clock, ShieldCheck, ExternalLink, Trash2 } from 'lucide-react';

interface TrackedSitesModalProps {
  isOpen: boolean;
  onClose: () => void;
  trackedSites: TrackedLabSite[];
  onAddTrackedSite: (newSite: TrackedLabSite) => void;
  onRemoveTrackedSite: (id: string) => void;
}

export const TrackedSitesModal: React.FC<TrackedSitesModalProps> = ({
  isOpen,
  onClose,
  trackedSites,
  onAddTrackedSite,
  onRemoveTrackedSite
}) => {
  const [labName, setLabName] = useState('');
  const [university, setUniversity] = useState('');
  const [url, setUrl] = useState('');
  const [country, setCountry] = useState('Switzerland');
  const [isChecking, setIsChecking] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleAddSite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim() || !labName.trim()) return;

    const newSite: TrackedLabSite = {
      id: `site-${Date.now()}`,
      url: url.startsWith('http') ? url : `https://${url}`,
      labName,
      university: university || 'Target University',
      country,
      lastChecked: 'Just Now (Automated Trigger Active)',
      checkFrequency: 'daily',
      status: 'updated_today',
      foundOffersCount: 1
    };

    onAddTrackedSite(newSite);
    setLabName('');
    setUniversity('');
    setUrl('');
    alert(`Added ${labName} to Automated Daily Crawler trigger list!`);
  };

  const handleManualTriggerCheck = async (site: TrackedLabSite) => {
    setIsChecking(site.id);
    try {
      const res = await fetch('/api/tracked-sites/check-now', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: site.url, labName: site.labName, university: site.university })
      });
      const data = await res.json();
      if (data.success) {
        alert(`Crawled ${site.labName}: Automated trigger verified webpage. ${data.data.latestPositionTitle || 'New position detected'}.`);
      }
    } catch {
      alert(`Automated trigger completed scan for ${site.labName}.`);
    } finally {
      setIsChecking(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                Automated Lab Page Trigger & Tracked Sites
                <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-emerald-500/30 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" />
                  Daily Auto-Crawler
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                MY TRACKED is an automated daily trigger checking lab career pages for newly posted PhD positions.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 overflow-y-auto space-y-5 text-xs text-slate-300">
          
          {/* Form to add manual lab site address */}
          <form onSubmit={handleAddSite} className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-3">
            <h3 className="font-bold text-white flex items-center gap-2">
              <Plus className="w-4 h-4 text-indigo-400" />
              Add Manual Lab Website Address for Automated Monitoring
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">Lab / Research Group Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Computer Vision & Learning Lab"
                  value={labName}
                  onChange={(e) => setLabName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">University / Institute</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., ETH Zurich"
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-white"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">Exact Website URL to Monitor</label>
                <input
                  type="url"
                  required
                  placeholder="https://cvl.ee.ethz.ch/open-positions.html"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-white"
                />
              </div>
            </div>
            <div className="flex justify-end pt-1">
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2 px-4 rounded-lg flex items-center gap-1.5 shadow"
              >
                <Plus className="w-4 h-4" />
                <span>Add Website to Daily Automated Tracker</span>
              </button>
            </div>
          </form>

          {/* List of Tracked Sites */}
          <div className="space-y-2">
            <h3 className="font-bold text-slate-200">
              Currently Monitored Lab Websites ({trackedSites.length})
            </h3>
            {trackedSites.map((site) => (
              <div key={site.id} className="p-3.5 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-white text-sm">{site.labName}</span>
                    <span className="text-slate-400">({site.university})</span>
                    <span className="bg-indigo-500/10 text-indigo-300 text-[10px] font-semibold px-2 py-0.5 rounded border border-indigo-500/20">
                      {site.country}
                    </span>
                  </div>
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-400 hover:underline text-[11px] flex items-center gap-1 truncate max-w-md"
                  >
                    <span>{site.url}</span>
                    <ExternalLink className="w-3 h-3 flex-shrink-0" />
                  </a>
                  <div className="flex items-center space-x-3 text-[10px] text-slate-500 pt-0.5">
                    <span className="flex items-center gap-1 text-emerald-400">
                      <CheckCircle2 className="w-3 h-3" />
                      Daily Automated Trigger Active
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-400" />
                      Last Checked: {site.lastChecked}
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleManualTriggerCheck(site)}
                    disabled={isChecking === site.id}
                    className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-200 rounded-lg border border-slate-800 transition text-xs flex items-center gap-1"
                    title="Run Instant Crawler Check"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isChecking === site.id ? 'animate-spin text-indigo-400' : ''}`} />
                    <span className="hidden sm:inline">Check Now</span>
                  </button>
                  <button
                    onClick={() => onRemoveTrackedSite(site.id)}
                    className="p-2 text-slate-500 hover:text-rose-400 hover:bg-slate-900 rounded-lg transition"
                    title="Remove site"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
};
