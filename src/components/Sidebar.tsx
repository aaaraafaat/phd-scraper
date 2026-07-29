import React from 'react';
import {
  Bookmark,
  Globe2,
  Search,
  Filter,
  CheckCircle,
  Clock,
  Building2,
  GraduationCap,
  Sparkles,
  MapPin,
  Coins,
  ChevronRight,
  Star,
  RefreshCw
} from 'lucide-react';
import { PhDPosition, DiscoveryGenre, SearchFilters } from '../types';

interface SidebarProps {
  positions: PhDPosition[];
  selectedId: string | null;
  onSelectPosition: (id: string) => void;
  activeGenre: DiscoveryGenre;
  onChangeGenre: (genre: DiscoveryGenre) => void;
  filters: SearchFilters;
  onUpdateFilters: (newFilters: Partial<SearchFilters>) => void;
  onToggleShortlist: (id: string, e: React.MouseEvent) => void;
  onTriggerWebSearch: () => void;
  isSearchingWeb: boolean;
  onOpenTrackedSitesModal?: () => void;
  onOpenAggregatorsModal?: () => void;
}

const COUNTRIES_LIST = [
  'All Countries',
  'Switzerland',
  'United Kingdom',
  'United States',
  'Netherlands',
  'Germany',
  'Singapore',
  'Australia',
  'Canada',
  'Japan',
  'Sweden',
  'France'
];

const FIELDS_LIST = [
  'All Fields',
  'Computer Science & AI',
  'Biomedical & Health',
  'Chemistry & Materials',
  'Physics & Quantum',
  'Engineering',
  'Environmental & Earth Science',
  'Social Sciences & Humanities',
  'Mathematics & Statistics'
];

export const Sidebar: React.FC<SidebarProps> = ({
  positions,
  selectedId,
  onSelectPosition,
  activeGenre,
  onChangeGenre,
  filters,
  onUpdateFilters,
  onToggleShortlist,
  onTriggerWebSearch,
  isSearchingWeb,
  onOpenTrackedSitesModal,
  onOpenAggregatorsModal,
}) => {
  // Counts by genre
  const userTrackedCount = positions.filter((p) => p.genre === 'user_tracked').length;
  const aggregatorsCount = positions.filter((p) => p.genre === 'aggregators').length;
  const webSearchCount = positions.filter((p) => p.genre === 'web_search').length;

  // Filter positions
  const filteredPositions = positions.filter((p) => {
    // Genre match
    if (activeGenre === 'watchlist') {
      if (!p.isShortlisted && p.genre !== 'watchlist') return false;
    } else {
      if (p.genre !== activeGenre) return false;
    }

    // Shortlisted filter
    if (filters.onlyShortlisted && !p.isShortlisted) return false;

    // Keyword match
    if (filters.keyword.trim()) {
      const q = filters.keyword.toLowerCase();
      const matchTitle = p.title.toLowerCase().includes(q);
      const matchUni = p.university.toLowerCase().includes(q);
      const matchDept = p.department.toLowerCase().includes(q);
      const matchProf = p.professor?.name?.toLowerCase().includes(q);
      const matchField = p.subjectField.toLowerCase().includes(q);
      const matchCountry = p.country.toLowerCase().includes(q);
      if (!matchTitle && !matchUni && !matchDept && !matchProf && !matchField && !matchCountry) {
        return false;
      }
    }

    // Country filter
    if (filters.country && filters.country !== 'All Countries') {
      if (p.country.toLowerCase() !== filters.country.toLowerCase()) return false;
    }

    // Field filter
    if (filters.subjectField && filters.subjectField !== 'All Fields') {
      if (p.subjectField !== filters.subjectField) return false;
    }

    // Funding filter
    if (filters.fundingStatus && filters.fundingStatus !== 'all') {
      if (p.fundingStatus !== filters.fundingStatus) return false;
    }

    // Application Status filter
    if (filters.applicationStatus && filters.applicationStatus !== 'all') {
      if (p.status !== filters.applicationStatus) return false;
    }

    return true;
  });

  const getFundingBadgeClass = (status: string) => {
    switch (status) {
      case 'fully_funded':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';
      case 'stipend_tuition':
        return 'bg-teal-500/20 text-teal-300 border-teal-500/30';
      case 'fellowship_required':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/30';
      default:
        return 'bg-slate-800 text-slate-300 border-slate-700';
    }
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'shortlisted':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/30';
      case 'preparing':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      case 'contacted_professor':
        return 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30';
      case 'submitted':
        return 'bg-purple-500/20 text-purple-300 border-purple-500/30';
      case 'interviewing':
        return 'bg-pink-500/20 text-pink-300 border-pink-500/30';
      case 'offer':
        return 'bg-emerald-500/30 text-emerald-200 border-emerald-400/80 font-bold';
      default:
        return 'bg-slate-800 text-slate-400 border-slate-700';
    }
  };

  const formatStatusLabel = (s: string) => {
    return s.replace('_', ' ').toUpperCase();
  };

  return (
    <aside className="w-full lg:w-[410px] xl:w-[440px] flex-shrink-0 bg-slate-900 border-r border-slate-800 flex flex-col h-auto lg:h-[calc(100vh-57px)]">
      
      {/* 1. DISCOVERY GENRE TABS */}
      <div className="p-3 bg-slate-950/60 border-b border-slate-800">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2 px-1 flex items-center justify-between">
          <span>Discovery Genre / Source</span>
          <span className="text-[10px] text-slate-500 lowercase">4 Search Modes</span>
        </div>
        <div className="grid grid-cols-4 gap-1 bg-slate-950 p-1 rounded-xl text-xs font-medium border border-slate-800/80">
          
          {/* 1. MY TRACKED (Automated Triggered Tab) */}
          <button
            onClick={() => onChangeGenre('user_tracked')}
            className={`flex flex-col items-center py-2 px-1 rounded-lg transition ${
              activeGenre === 'user_tracked'
                ? 'bg-indigo-600 text-white shadow-md font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <div className="flex items-center space-x-1">
              <Bookmark className="w-3.5 h-3.5" />
              <span className="truncate">Tracked</span>
            </div>
            <span className="text-[10px] opacity-80 font-normal mt-0.5">
              ({userTrackedCount})
            </span>
          </button>

          {/* 2. AGGREGATORS */}
          <button
            onClick={() => onChangeGenre('aggregators')}
            className={`flex flex-col items-center py-2 px-1 rounded-lg transition ${
              activeGenre === 'aggregators'
                ? 'bg-indigo-600 text-white shadow-md font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <div className="flex items-center space-x-1">
              <Globe2 className="w-3.5 h-3.5" />
              <span className="truncate">Aggregators</span>
            </div>
            <span className="text-[10px] opacity-80 font-normal mt-0.5">
              ({aggregatorsCount})
            </span>
          </button>

          {/* 3. AI FINDER / WEB SCRAPING */}
          <button
            onClick={() => onChangeGenre('web_search')}
            className={`flex flex-col items-center py-2 px-1 rounded-lg transition ${
              activeGenre === 'web_search'
                ? 'bg-indigo-600 text-white shadow-md font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <div className="flex items-center space-x-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span className="truncate">AI Finder</span>
            </div>
            <span className="text-[10px] opacity-80 font-normal mt-0.5">
              ({webSearchCount})
            </span>
          </button>

          {/* 4. WATCH LIST */}
          <button
            onClick={() => onChangeGenre('watchlist')}
            className={`flex flex-col items-center py-2 px-1 rounded-lg transition ${
              activeGenre === 'watchlist'
                ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                : 'text-amber-400 hover:text-amber-200 hover:bg-slate-800/60'
            }`}
          >
            <div className="flex items-center space-x-1">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span className="truncate">Watch List</span>
            </div>
            <span className="text-[10px] opacity-90 font-normal mt-0.5">
              ({positions.filter(p => p.isShortlisted || p.genre === 'watchlist').length})
            </span>
          </button>

        </div>

        {/* Genre Action Bar */}
        <div className="mt-2 text-[11px]">
          {activeGenre === 'user_tracked' && (
            <div className="flex items-center justify-between bg-slate-900 p-2 rounded-lg border border-slate-800">
              <span className="text-slate-400">Automated daily check for lab sites</span>
              {onOpenTrackedSitesModal && (
                <button
                  onClick={onOpenTrackedSitesModal}
                  className="px-2.5 py-1 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded text-[10px] shadow"
                >
                  + Add / Manage Lab URLs
                </button>
              )}
            </div>
          )}

          {activeGenre === 'aggregators' && (
            <div className="flex items-center justify-between bg-slate-900 p-2 rounded-lg border border-slate-800">
              <span className="text-slate-400">FindAPhD, DAAD, EURAXESS & custom portals</span>
              {onOpenAggregatorsModal && (
                <button
                  onClick={onOpenAggregatorsModal}
                  className="px-2.5 py-1 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded text-[10px] shadow"
                >
                  + Add Aggregator Source
                </button>
              )}
            </div>
          )}

          {activeGenre === 'web_search' && (
            <div className="flex items-center justify-between bg-slate-900 p-2 rounded-lg border border-slate-800">
              <span className="text-slate-400">Open-source web scraping & domain search</span>
              <button
                onClick={onTriggerWebSearch}
                disabled={isSearchingWeb}
                className="px-2.5 py-1 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded text-[10px] shadow flex items-center gap-1"
              >
                <RefreshCw className={`w-3 h-3 ${isSearchingWeb ? 'animate-spin' : ''}`} />
                <span>{isSearchingWeb ? 'Scraping...' : 'Run Web Scraper'}</span>
              </button>
            </div>
          )}

          {activeGenre === 'watchlist' && (
            <div className="p-2 bg-amber-500/10 border border-amber-500/30 rounded-lg text-amber-300 text-[11px] font-semibold flex items-center justify-between">
              <span>All saved openings ready for 5-Step Apply Page</span>
              <span className="bg-amber-400 text-slate-950 px-2 py-0.5 rounded text-[10px] font-bold">
                Watchlist
              </span>
            </div>
          )}
        </div>
      </div>

      {/* 2. FILTERS & SEARCH CONTROLS */}
      <div className="p-3 border-b border-slate-800 bg-slate-900 space-y-2 text-xs">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1.5 font-semibold text-slate-300">
            <Filter className="w-3.5 h-3.5 text-indigo-400" />
            <span>Filter Positions ({filteredPositions.length})</span>
          </div>

          {/* Only Shortlisted Toggle */}
          <label className="flex items-center space-x-1.5 cursor-pointer text-slate-400 hover:text-slate-200">
            <input
              type="checkbox"
              checked={filters.onlyShortlisted}
              onChange={(e) => onUpdateFilters({ onlyShortlisted: e.target.checked })}
              className="rounded bg-slate-800 border-slate-700 text-indigo-500 focus:ring-indigo-500 w-3.5 h-3.5"
            />
            <span className="text-[11px] font-medium flex items-center gap-1">
              <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
              Shortlisted Only
            </span>
          </label>
        </div>

        {/* Dropdown Filters Grid */}
        <div className="grid grid-cols-2 gap-2">
          
          {/* Country Selector */}
          <div>
            <select
              value={filters.country}
              onChange={(e) => onUpdateFilters({ country: e.target.value })}
              className="w-full bg-slate-800/90 border border-slate-700 rounded-lg px-2 py-1.5 text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            >
              {COUNTRIES_LIST.map((c) => (
                <option key={c} value={c} className="bg-slate-900 text-slate-200">
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Subject Field Selector */}
          <div>
            <select
              value={filters.subjectField}
              onChange={(e) => onUpdateFilters({ subjectField: e.target.value })}
              className="w-full bg-slate-800/90 border border-slate-700 rounded-lg px-2 py-1.5 text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            >
              {FIELDS_LIST.map((f) => (
                <option key={f} value={f} className="bg-slate-900 text-slate-200">
                  {f}
                </option>
              ))}
            </select>
          </div>

        </div>

        {/* AI Discovery Banner when in Web Search mode */}
        {activeGenre === 'web_search' && (
          <div className="pt-1">
            <button
              onClick={onTriggerWebSearch}
              disabled={isSearchingWeb}
              className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-amber-500 to-indigo-600 hover:from-amber-600 hover:to-indigo-700 text-white font-semibold py-2 px-3 rounded-lg shadow-md border border-amber-400/30 transition disabled:opacity-60 cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSearchingWeb ? 'animate-spin' : ''}`} />
              <span>
                {isSearchingWeb
                  ? 'Searching Global Academic Web...'
                  : 'Discover Live PhD Offers with AI'}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* 3. POSITIONS LIST */}
      <div className="flex-1 overflow-y-auto divide-y divide-slate-800/60 p-2 space-y-1.5 bg-slate-950/40">
        {filteredPositions.length === 0 ? (
          <div className="p-8 text-center text-slate-500">
            <GraduationCap className="w-10 h-10 mx-auto text-slate-600 mb-2 stroke-1" />
            <p className="font-semibold text-slate-400 text-sm">No positions found</p>
            <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
              {activeGenre === 'web_search'
                ? 'Click "Discover Live PhD Offers with AI" above to search global university portals.'
                : 'Try adjusting your filters or keyword search above.'}
            </p>
          </div>
        ) : (
          filteredPositions.map((p) => {
            const isSelected = p.id === selectedId;

            return (
              <div
                key={p.id}
                onClick={() => onSelectPosition(p.id)}
                className={`p-3 rounded-xl border transition cursor-pointer relative group ${
                  isSelected
                    ? 'bg-slate-800/95 border-indigo-500/80 shadow-md ring-1 ring-indigo-500/30'
                    : 'bg-slate-900/90 hover:bg-slate-800/60 border-slate-800 hover:border-slate-700'
                }`}
              >
                {/* Top Row: Country & Shortlist Star */}
                <div className="flex items-center justify-between text-xs mb-1">
                  <div className="flex items-center space-x-1.5">
                    <span className="font-semibold text-slate-300 flex items-center space-x-1">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      <span>{p.country}</span>
                    </span>
                    <span className="text-slate-600">•</span>
                    <span className="text-slate-400 truncate max-w-[150px]">
                      {p.university}
                    </span>
                  </div>

                  <button
                    onClick={(e) => onToggleShortlist(p.id, e)}
                    className="p-1 text-slate-500 hover:text-amber-400 transition"
                    title={p.isShortlisted ? 'Remove from shortlist' : 'Add to shortlist'}
                  >
                    <Star
                      className={`w-4 h-4 ${
                        p.isShortlisted
                          ? 'text-amber-400 fill-amber-400'
                          : 'hover:fill-amber-500/20'
                      }`}
                    />
                  </button>
                </div>

                {/* Position Title */}
                <h3 className="font-bold text-slate-100 text-sm leading-snug line-clamp-2 group-hover:text-indigo-300 transition mb-1.5">
                  {p.title}
                </h3>

                {/* Field & Professor */}
                <div className="text-xs text-slate-400 mb-2 flex items-center justify-between">
                  <span className="text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded font-medium text-[11px] border border-indigo-500/20">
                    {p.subjectField}
                  </span>
                  {p.professor?.name && (
                    <span className="truncate max-w-[140px] text-slate-400">
                      Prof. {p.professor.name.replace(/^Prof\.\s*/i, '')}
                    </span>
                  )}
                </div>

                {/* Bottom Badges: Funding & Status */}
                <div className="flex items-center justify-between text-[10px] pt-1.5 border-t border-slate-800/80">
                  <span
                    className={`px-2 py-0.5 rounded-full font-medium border ${getFundingBadgeClass(
                      p.fundingStatus
                    )}`}
                  >
                    {p.fundingStatus === 'fully_funded'
                      ? 'Fully Funded'
                      : p.fundingStatus === 'stipend_tuition'
                      ? 'Stipend + Tuition'
                      : 'Partial / Fellowship'}
                  </span>

                  <span
                    className={`px-2 py-0.5 rounded border font-medium ${getStatusBadgeClass(
                      p.status
                    )}`}
                  >
                    {formatStatusLabel(p.status)}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>

    </aside>
  );
};
