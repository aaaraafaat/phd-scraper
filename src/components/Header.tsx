import React from 'react';
import { GraduationCap, Plus, FileText, Download, Building2, User, LifeBuoy, Layers, Globe, BarChart3, Star, CheckCircle2 } from 'lucide-react';
import { PhDPosition, UserAccount } from '../types';

export type DashboardMode = 'search' | 'map_dashboard' | 'subject_analytics' | 'apply';

interface HeaderProps {
  positions: PhDPosition[];
  activeMode: DashboardMode;
  onSwitchMode: (mode: DashboardMode) => void;
  searchTerm: string;
  onSearchChange: (val: string) => void;
  onOpenAddModal: () => void;
  onOpenAuthModal: () => void;
  onOpenUniversityModal: () => void;
  onOpenContactAdminModal: () => void;
  onOpenExportModal: () => void;
  currentUser: UserAccount;
}

export const Header: React.FC<HeaderProps> = ({
  positions,
  activeMode,
  onSwitchMode,
  searchTerm,
  onSearchChange,
  onOpenAddModal,
  onOpenAuthModal,
  onOpenUniversityModal,
  onOpenContactAdminModal,
  onOpenExportModal,
  currentUser,
}) => {
  const watchlistCount = positions.filter((p) => p.isShortlisted || p.genre === 'watchlist').length;

  return (
    <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-30 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between py-2.5 gap-2.5">
          
          {/* Logo & Main Mode Nav */}
          <div className="flex flex-wrap items-center space-x-3 w-full lg:w-auto justify-between lg:justify-start">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-sky-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h1 className="text-base font-bold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
                    PhD Tracker & Apply Hub
                  </h1>
                </div>
                <p className="text-[11px] text-slate-400 hidden sm:block">
                  Automated Lab Crawler, University Directory & Package Wizard
                </p>
              </div>
            </div>

            {/* Navigation Mode Switcher */}
            <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-medium space-x-1">
              <button
                onClick={() => onSwitchMode('search')}
                className={`px-2.5 py-1.5 rounded-lg transition ${
                  activeMode === 'search'
                    ? 'bg-indigo-600 text-white font-semibold shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Search & Discover
              </button>

              <button
                onClick={() => onSwitchMode('map_dashboard')}
                className={`px-2.5 py-1.5 rounded-lg transition flex items-center space-x-1 ${
                  activeMode === 'map_dashboard'
                    ? 'bg-indigo-600 text-white font-semibold shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Globe className="w-3.5 h-3.5 text-sky-400" />
                <span>Global Earth Map</span>
              </button>

              <button
                onClick={() => onSwitchMode('subject_analytics')}
                className={`px-2.5 py-1.5 rounded-lg transition flex items-center space-x-1 ${
                  activeMode === 'subject_analytics'
                    ? 'bg-indigo-600 text-white font-semibold shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <BarChart3 className="w-3.5 h-3.5 text-amber-400" />
                <span>Subject Analytics & Trends</span>
              </button>

              <button
                onClick={() => onSwitchMode('apply')}
                className={`px-2.5 py-1.5 rounded-lg transition flex items-center space-x-1 ${
                  activeMode === 'apply'
                    ? 'bg-indigo-600 text-white font-semibold shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5 text-emerald-400" />
                <span>Apply Page</span>
                <span className="bg-amber-400 text-slate-950 text-[10px] font-extrabold px-1.5 py-0.2 rounded-full">
                  {watchlistCount}
                </span>
              </button>
            </div>
          </div>

          {/* Quick Actions & Modals */}
          <div className="flex flex-wrap items-center space-x-2 w-full md:w-auto justify-end text-xs">
            
            {/* University Database Modal Trigger */}
            <button
              onClick={onOpenUniversityModal}
              className="flex items-center space-x-1.5 px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg border border-slate-700 transition"
              title="University & PhD Stipends Directory"
            >
              <Building2 className="w-3.5 h-3.5 text-indigo-400" />
              <span className="hidden sm:inline">University DB</span>
            </button>

            {/* Contact System Admin Button */}
            <button
              onClick={onOpenContactAdminModal}
              className="flex items-center space-x-1.5 px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg border border-slate-700 transition"
              title="Contact System Administrator / Support"
            >
              <LifeBuoy className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Contact Admin</span>
            </button>

            {/* Auth / Profile Modal Trigger */}
            <button
              onClick={onOpenAuthModal}
              className="flex items-center space-x-1.5 px-3 py-1.5 bg-indigo-950/80 hover:bg-indigo-900 text-indigo-300 rounded-lg border border-indigo-700/60 transition"
              title="User Login / Google Account & CV Settings"
            >
              <User className="w-3.5 h-3.5 text-indigo-400" />
              <span className="truncate max-w-[100px]">
                {currentUser.name ? currentUser.name : 'Sign In'}
              </span>
              {currentUser.isVerified && <CheckCircle2 className="w-3 h-3 text-emerald-400" />}
            </button>

            {/* Add Position Button */}
            <button
              onClick={onOpenAddModal}
              className="flex items-center space-x-1 bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-lg font-semibold shadow transition cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add PhD</span>
            </button>

            {/* Export Backup */}
            <button
              onClick={onOpenExportModal}
              className="p-1.5 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg border border-slate-700 transition"
              title="Export or Import Backup JSON"
            >
              <Download className="w-4 h-4" />
            </button>

          </div>

        </div>
      </div>
    </header>
  );
};
;
