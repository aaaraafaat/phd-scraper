import React, { useState } from 'react';
import { AggregatorSource } from '../types';
import { X, Plus, Database, ExternalLink, CheckCircle2, Search, Globe } from 'lucide-react';

interface AggregatorsModalProps {
  isOpen: boolean;
  onClose: () => void;
  aggregators: AggregatorSource[];
  onToggleAggregator: (id: string) => void;
  onAddAggregator: (newAggregator: AggregatorSource) => void;
}

export const AggregatorsModal: React.FC<AggregatorsModalProps> = ({
  isOpen,
  onClose,
  aggregators,
  onToggleAggregator,
  onAddAggregator
}) => {
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Global Academic Portal');

  if (!isOpen) return null;

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !url.trim()) return;

    const newAgg: AggregatorSource = {
      id: `agg-${Date.now()}`,
      name,
      url: url.startsWith('http') ? url : `https://${url}`,
      description: description || 'Custom aggregator source for PhD search',
      isCustom: true,
      active: true,
      category
    };

    onAddAggregator(newAgg);
    setName('');
    setUrl('');
    setDescription('');
    alert(`Added ${name} to Aggregators list!`);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white">
                Aggregator Sources & Custom Search Engines
              </h2>
              <p className="text-xs text-slate-400">
                Configure websites and portal aggregators scanned for PhD opportunities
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
          
          {/* Add Manual Aggregator Form */}
          <form onSubmit={handleAddCustom} className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-3">
            <h3 className="font-bold text-white flex items-center gap-2">
              <Plus className="w-4 h-4 text-indigo-400" />
              Manually Add Custom Aggregator Site / Search Engine
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">Portal Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., ScholarShipDB / NatureJobs"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">Category</label>
                <input
                  type="text"
                  placeholder="e.g., European Grants / Global PhDs"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded p-2 text-white"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">Target Portal Web URL</label>
                <input
                  type="url"
                  required
                  placeholder="https://www.findaphd.com"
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
                <span>Save Aggregator Source</span>
              </button>
            </div>
          </form>

          {/* List of Aggregators */}
          <div className="space-y-2">
            <h3 className="font-bold text-slate-200">
              Active & Available Aggregators ({aggregators.length})
            </h3>
            {aggregators.map((agg) => (
              <div key={agg.id} className="p-3.5 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-white text-sm">{agg.name}</span>
                    <span className="bg-indigo-500/10 text-indigo-300 text-[10px] font-semibold px-2 py-0.5 rounded border border-indigo-500/20">
                      {agg.category}
                    </span>
                    {agg.isCustom && (
                      <span className="bg-amber-500/20 text-amber-300 text-[10px] font-semibold px-2 py-0.5 rounded border border-amber-500/30">
                        Custom Added
                      </span>
                    )}
                  </div>
                  <p className="text-slate-400 text-[11px]">{agg.description}</p>
                  <a
                    href={agg.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-400 hover:underline text-[11px] flex items-center gap-1"
                  >
                    <span>{agg.url}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <button
                  onClick={() => onToggleAggregator(agg.id)}
                  className={`px-3 py-1.5 rounded-lg font-semibold text-xs transition border ${
                    agg.active
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                      : 'bg-slate-900 text-slate-500 border-slate-800 hover:text-slate-300'
                  }`}
                >
                  {agg.active ? 'Active Source' : 'Disabled'}
                </button>
              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
};
