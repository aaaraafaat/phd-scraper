import React, { useState } from 'react';
import { PhDPosition } from '../types';
import { MapPin, Globe, ArrowRight, Star, ExternalLink, Building, DollarSign, Filter, BookOpen } from 'lucide-react';

interface GlobalMapDashboardProps {
  positions: PhDPosition[];
  onSelectPosition: (positionId: string) => void;
  onNavigateToSearch: () => void;
}

interface UniversityLocation {
  id: string;
  university: string;
  city: string;
  country: string;
  continent: 'Europe' | 'North America' | 'Asia-Pacific' | 'Other';
  lat: number; // For SVG mapping (% from top 0..100)
  lng: number; // For SVG mapping (% from left 0..100)
  positions: PhDPosition[];
  avgStipend: string;
}

export const GlobalMapDashboard: React.FC<GlobalMapDashboardProps> = ({
  positions,
  onSelectPosition,
  onNavigateToSearch,
}) => {
  const [selectedContinent, setSelectedContinent] = useState<string>('All');
  const [activePinId, setActivePinId] = useState<string | null>(null);
  const [hoveredPin, setHoveredPin] = useState<UniversityLocation | null>(null);

  // Map coordinates relative to world map SVG canvas (X %, Y %)
  const LOCATION_COORDINATES: Record<string, { lat: number; lng: number; continent: 'Europe' | 'North America' | 'Asia-Pacific' | 'Other' }> = {
    'ETH Zurich': { lng: 51, lat: 38, continent: 'Europe' },
    'University of Cambridge': { lng: 47, lat: 34, continent: 'Europe' },
    'Massachusetts Institute of Technology (MIT)': { lng: 28, lat: 38, continent: 'North America' },
    'TU Delft & QuTech': { lng: 49, lat: 35, continent: 'Europe' },
    'National University of Singapore (NUS)': { lng: 78, lat: 62, continent: 'Asia-Pacific' },
    'Max Planck Institute for the Science of Light & FAU Erlangen': { lng: 52, lat: 36, continent: 'Europe' },
    'University of Oxford': { lng: 47.5, lat: 34.5, continent: 'Europe' },
    'Stanford University': { lng: 18, lat: 42, continent: 'North America' },
    'University of Tokyo': { lng: 86, lat: 42, continent: 'Asia-Pacific' },
    'University of Toronto': { lng: 26, lat: 36, continent: 'North America' },
    'KTH Royal Institute of Technology': { lng: 54, lat: 28, continent: 'Europe' },
  };

  // Group positions by University
  const universityGroups = React.useMemo(() => {
    const map = new Map<string, UniversityLocation>();

    positions.forEach((p) => {
      const coords = LOCATION_COORDINATES[p.university] || {
        lng: p.country === 'United States' ? 22 : p.country === 'United Kingdom' ? 47 : p.country === 'Germany' ? 52 : p.country === 'Switzerland' ? 51 : 50,
        lat: p.country === 'United States' ? 40 : p.country === 'United Kingdom' ? 34 : p.country === 'Germany' ? 36 : p.country === 'Switzerland' ? 38 : 45,
        continent: p.country === 'United States' ? 'North America' : p.country === 'Singapore' ? 'Asia-Pacific' : 'Europe',
      };

      if (!map.has(p.university)) {
        map.set(p.university, {
          id: p.university,
          university: p.university,
          city: p.city,
          country: p.country,
          continent: coords.continent,
          lat: coords.lat,
          lng: coords.lng,
          positions: [p],
          avgStipend: p.fundingDetails || 'Fully Funded PhD',
        });
      } else {
        map.get(p.university)!.positions.push(p);
      }
    });

    return Array.from(map.values());
  }, [positions]);

  // Country counts breakdown
  const countryCounts = React.useMemo(() => {
    const counts: Record<string, { count: number; positions: PhDPosition[] }> = {};
    positions.forEach((p) => {
      if (!counts[p.country]) {
        counts[p.country] = { count: 0, positions: [] };
      }
      counts[p.country].count++;
      counts[p.country].positions.push(p);
    });
    return Object.entries(counts).sort((a, b) => b[1].count - a[1].count);
  }, [positions]);

  // Filtered pins
  const filteredPins = universityGroups.filter((pin) => {
    if (selectedContinent !== 'All' && pin.continent !== selectedContinent) return false;
    return true;
  });

  const activePin = universityGroups.find((p) => p.id === activePinId) || filteredPins[0] || null;

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6">
      
      {/* Title & Stats Ribbon */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="p-2 bg-indigo-600/20 text-indigo-400 rounded-xl border border-indigo-500/30">
              <Globe className="w-5 h-5" />
            </span>
            <h1 className="text-xl font-extrabold text-white">Interactive Global PhD Map</h1>
            <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full">
              Live As Of Today ({new Date().toLocaleDateString()})
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            Explore active doctoral offers across research hubs worldwide. Hover over university nodes for live position previews or click to view detailed application deadlines and funding packages.
          </p>
        </div>

        {/* Region Filter Buttons */}
        <div className="flex flex-wrap items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
          {['All', 'Europe', 'North America', 'Asia-Pacific'].map((cont) => (
            <button
              key={cont}
              onClick={() => setSelectedContinent(cont)}
              className={`px-3 py-1.5 rounded-lg font-medium transition ${
                selectedContinent === cont
                  ? 'bg-indigo-600 text-white font-bold shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {cont}
            </button>
          ))}
        </div>
      </div>

      {/* MAP & ANNOTATION CONTAINER */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* WORLD MAP GRAPHIC CANVAS */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-4 relative min-h-[420px] flex flex-col justify-between overflow-hidden shadow-2xl">
          
          {/* Header Map overlay */}
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2 z-10">
            <span className="flex items-center space-x-1 font-semibold text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-indigo-400" />
              <span>Click a pin to view active university vacancies</span>
            </span>
            <span className="text-[11px] text-slate-500">
              Showing {filteredPins.reduce((acc, p) => acc + p.positions.length, 0)} total offers
            </span>
          </div>

          {/* SVG Earth Silhouette & Pins */}
          <div className="relative w-full h-[360px] bg-slate-950/80 rounded-xl border border-slate-800/80 overflow-hidden flex items-center justify-center">
            
            {/* World Grid Lines */}
            <svg className="absolute inset-0 w-full h-full opacity-15 pointer-events-none stroke-slate-500" strokeDasharray="3 3">
              <line x1="0" y1="25%" x2="100%" y2="25%" />
              <line x1="0" y1="50%" x2="100%" y2="50%" />
              <line x1="0" y1="75%" x2="100%" y2="75%" />
              <line x1="25%" y1="0" x2="25%" y2="100%" />
              <line x1="50%" y1="0" x2="50%" y2="100%" />
              <line x1="75%" y1="0" x2="75%" y2="100%" />
            </svg>

            {/* Stylized Earth Continent Shapes */}
            <svg className="w-full h-full opacity-25 fill-slate-700 pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
              {/* North America */}
              <path d="M 10 20 Q 20 15, 32 22 T 30 45 T 15 35 Z" />
              {/* South America */}
              <path d="M 28 50 Q 35 55, 32 75 T 25 85 Z" />
              {/* Europe */}
              <path d="M 45 18 Q 58 18, 55 38 T 42 35 Z" />
              {/* Africa */}
              <path d="M 45 42 Q 58 45, 55 70 T 46 65 Z" />
              {/* Asia */}
              <path d="M 60 18 Q 88 15, 85 45 T 62 40 Z" />
              {/* Australia */}
              <path d="M 78 68 Q 88 68, 85 82 T 76 80 Z" />
            </svg>

            {/* University Location Pins */}
            {filteredPins.map((pin) => {
              const isActive = activePinId === pin.id || (hoveredPin && hoveredPin.id === pin.id);
              return (
                <div
                  key={pin.id}
                  style={{ left: `${pin.lng}%`, top: `${pin.lat}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer group"
                  onClick={() => setActivePinId(pin.id)}
                  onMouseEnter={() => setHoveredPin(pin)}
                  onMouseLeave={() => setHoveredPin(null)}
                >
                  {/* Pulse Ring */}
                  <div className={`absolute -inset-2 rounded-full animate-ping opacity-75 ${isActive ? 'bg-amber-400' : 'bg-indigo-500'}`} />

                  {/* Pin Circle */}
                  <div className={`relative flex items-center justify-center rounded-full font-extrabold text-[11px] transition-all duration-300 shadow-lg ${
                    isActive
                      ? 'w-8 h-8 bg-amber-400 text-slate-950 scale-125 ring-4 ring-amber-400/30'
                      : 'w-7 h-7 bg-indigo-600 text-white border border-indigo-400 hover:scale-110'
                  }`}>
                    {pin.positions.length}
                  </div>

                  {/* Hover Floating Badge */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:flex flex-col items-center z-30 pointer-events-none whitespace-nowrap">
                    <div className="bg-slate-900 border border-slate-700 text-white text-[11px] font-semibold py-1 px-2.5 rounded-lg shadow-xl flex items-center space-x-1.5">
                      <span className="font-bold text-amber-400">{pin.university}</span>
                      <span className="text-slate-400">• {pin.city}, {pin.country}</span>
                    </div>
                    <div className="w-2 h-2 bg-slate-900 rotate-45 border-r border-b border-slate-700 -mt-1" />
                  </div>
                </div>
              );
            })}

          </div>

          {/* Map Footer Info */}
          <div className="mt-3 flex flex-wrap items-center justify-between text-[11px] text-slate-400 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800">
            <div className="flex items-center space-x-4">
              <span className="flex items-center space-x-1">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
                <span>Selected University</span>
              </span>
              <span className="flex items-center space-x-1">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-600 inline-block" />
                <span>Active Research Node</span>
              </span>
            </div>
            <span>Click any node to open university profile</span>
          </div>

        </div>

        {/* RIGHT PANEL: SELECTED UNIVERSITY ANNOTATION & OFFERS */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-4 shadow-xl">
          {activePin ? (
            <div className="space-y-4">
              {/* University Header */}
              <div className="border-b border-slate-800 pb-3">
                <div className="flex items-center justify-between text-xs text-amber-400 font-bold mb-1">
                  <span className="flex items-center space-x-1">
                    <Building className="w-3.5 h-3.5" />
                    <span>{activePin.country} • {activePin.city}</span>
                  </span>
                  <span className="bg-amber-400/20 text-amber-300 px-2 py-0.5 rounded text-[10px]">
                    {activePin.positions.length} Active {activePin.positions.length === 1 ? 'PhD' : 'PhDs'}
                  </span>
                </div>

                <h2 className="text-lg font-bold text-white leading-tight">
                  {activePin.university}
                </h2>
                <p className="text-xs text-slate-400 mt-1 flex items-center space-x-1">
                  <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-300 font-medium">{activePin.avgStipend}</span>
                </p>
              </div>

              {/* Positions List for this University */}
              <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Available Vacancies
                </h3>

                {activePin.positions.map((pos) => (
                  <div
                    key={pos.id}
                    className="bg-slate-950 p-3 rounded-xl border border-slate-800 hover:border-indigo-500/50 transition space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-xs font-bold text-slate-100 line-clamp-2">
                        {pos.title}
                      </h4>
                      {pos.isShortlisted && (
                        <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 shrink-0" />
                      )}
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-400">
                      <span>Prof. {pos.professor.name.replace(/^Prof\.\s*(Dr\.\s*)?/, '')}</span>
                      <span className="text-indigo-400 font-semibold">{pos.subjectField}</span>
                    </div>

                    <div className="flex items-center justify-between pt-1 border-t border-slate-900 text-[10px]">
                      <span className="text-slate-500">Deadline: {pos.procedure.deadline}</span>
                      <button
                        onClick={() => {
                          onSelectPosition(pos.id);
                          onNavigateToSearch();
                        }}
                        className="text-amber-400 hover:text-amber-300 font-bold flex items-center space-x-1 transition"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-slate-400 text-xs">
              Select a university pin on the map to inspect positions.
            </div>
          )}

          {/* Action Link to Search View */}
          <button
            onClick={onNavigateToSearch}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2.5 rounded-xl transition flex items-center justify-center space-x-2 text-xs shadow-md cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            <span>Open All Positions in Search View</span>
          </button>
        </div>

      </div>

      {/* COUNTRY BREAKDOWN TABLE */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
        <h3 className="text-sm font-bold text-white mb-3 flex items-center space-x-2">
          <Globe className="w-4 h-4 text-indigo-400" />
          <span>PhD Opportunities by Country (Live Snapshot)</span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {countryCounts.map(([country, data]) => (
            <div
              key={country}
              className="bg-slate-950 p-3 rounded-xl border border-slate-800 hover:border-slate-700 transition"
            >
              <div className="text-xs font-bold text-slate-200 truncate">{country}</div>
              <div className="mt-1 flex items-baseline justify-between">
                <span className="text-lg font-extrabold text-amber-400">{data.count}</span>
                <span className="text-[10px] text-slate-500">
                  {data.count === 1 ? 'Offer' : 'Offers'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
