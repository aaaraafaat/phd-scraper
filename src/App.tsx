import React, { useState, useEffect } from 'react';
import { Header, DashboardMode } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { PositionDetail } from './components/PositionDetail';
import { AddPositionModal } from './components/AddPositionModal';
import { CVManagerModal } from './components/CVManagerModal';
import { ExportImportModal } from './components/ExportImportModal';
import { AuthModal } from './components/AuthModal';
import { ContactAdminModal } from './components/ContactAdminModal';
import { TrackedSitesModal } from './components/TrackedSitesModal';
import { AggregatorsModal } from './components/AggregatorsModal';
import { UniversityDatabaseModal } from './components/UniversityDatabaseModal';
import { ApplyWizardPage } from './components/ApplyWizardPage';
import { GlobalMapDashboard } from './components/GlobalMapDashboard';
import { SubjectAnalyticsDashboard } from './components/SubjectAnalyticsDashboard';

import { INITIAL_POSITIONS } from './data/initialPositions';
import { COMPREHENSIVE_UNIVERSITIES } from './data/universityDatabase';
import { 
  PhDPosition, 
  DiscoveryGenre, 
  SearchFilters, 
  CandidateProfile, 
  UserAccount, 
  TrackedLabSite, 
  AggregatorSource, 
  UniversityRecord 
} from './types';

const STORAGE_KEY_POSITIONS = 'phd_tracker_positions_v1';
const STORAGE_KEY_PROFILE = 'phd_tracker_profile_v1';
const STORAGE_KEY_USER = 'phd_tracker_user_v1';

const DEFAULT_TRACKED_SITES: TrackedLabSite[] = [
  {
    id: 'ts-1',
    url: 'https://cvl.ee.ethz.ch/open-positions.html',
    labName: 'Computer Vision & Learning Lab',
    university: 'ETH Zurich',
    country: 'Switzerland',
    lastChecked: 'Today 08:00 AM (Automated Trigger Active)',
    checkFrequency: 'daily',
    status: 'updated_today',
    foundOffersCount: 2
  },
  {
    id: 'ts-2',
    url: 'https://www.cl.cam.ac.uk/research/ai/vacancies/',
    labName: 'Cambridge AI Research Group',
    university: 'University of Cambridge',
    country: 'United Kingdom',
    lastChecked: 'Today 07:30 AM (Automated Trigger Active)',
    checkFrequency: 'daily',
    status: 'updated_today',
    foundOffersCount: 1
  }
];

const DEFAULT_AGGREGATORS: AggregatorSource[] = [
  {
    id: 'agg-1',
    name: 'FindAPhD',
    url: 'https://www.findaphd.com',
    description: 'Largest database of funded PhD research opportunities globally.',
    isCustom: false,
    active: true,
    category: 'Global PhD Portal'
  },
  {
    id: 'agg-2',
    name: 'DAAD Scholarships (Germany)',
    url: 'https://www me.daad.de',
    description: 'German Academic Exchange Service doctoral positions & grants.',
    isCustom: false,
    active: true,
    category: 'European Grants'
  },
  {
    id: 'agg-3',
    name: 'EURAXESS Jobs',
    url: 'https://euraxess.ec.europa.eu',
    description: 'European Commission researcher mobility & PhD vacancies.',
    isCustom: false,
    active: true,
    category: 'EU Commission'
  },
  {
    id: 'agg-4',
    name: 'AcademicPositions',
    url: 'https://academicpositions.com',
    description: 'European career portal for doctoral researchers and postdocs.',
    isCustom: false,
    active: true,
    category: 'Academic Portal'
  },
  {
    id: 'agg-5',
    name: 'ScholarshipDB',
    url: 'https://scholarshipdb.net',
    description: 'Automated aggregator for global scholarships and assistantships.',
    isCustom: false,
    active: true,
    category: 'Grants & Fellowships'
  }
];

const DEFAULT_UNIVERSITIES: UniversityRecord[] = [
  {
    id: 'u-1',
    name: 'ETH Zurich',
    country: 'Switzerland',
    city: 'Zurich',
    worldRank: 7,
    avgStipend: 'CHF 50,000 - CHF 68,000 / Year',
    topFields: ['Computer Science', 'Robotics', 'Quantum Physics', 'Bioengineering'],
    portalUrl: 'https://ethz.ch/en/doctorate.html',
    lastUpdated: 'Today'
  },
  {
    id: 'u-2',
    name: 'University of Cambridge',
    country: 'United Kingdom',
    city: 'Cambridge',
    worldRank: 2,
    avgStipend: '£19,237 + Full Tuition (UKRI Standard)',
    topFields: ['Machine Learning', 'Biomedical Sciences', 'Pure Mathematics'],
    portalUrl: 'https://www.postgraduate.study.cam.ac.uk',
    lastUpdated: 'Today'
  },
  {
    id: 'u-3',
    name: 'TU Delft',
    country: 'Netherlands',
    city: 'Delft',
    worldRank: 42,
    avgStipend: '€2,770 - €3,539 / Month (Gross Employee Status)',
    topFields: ['Aerospace', 'AI & Data Science', 'Sustainable Energy'],
    portalUrl: 'https://www.tudelft.nl/en/about-tu-delft/working-at-tu-delft/phd',
    lastUpdated: 'Today'
  },
  {
    id: 'u-4',
    name: 'Max Planck Society',
    country: 'Germany',
    city: 'Munich / Multiple Institutes',
    worldRank: 4,
    avgStipend: '€2,100 - €2,700 / Month Net (TVöD E13 Contract)',
    topFields: ['Quantum Optics', 'Neuroscience', 'Informatics', 'Astronomy'],
    portalUrl: 'https://www.mpg.de/doctoral_students',
    lastUpdated: 'Today'
  },
  {
    id: 'u-5',
    name: 'Stanford University',
    country: 'United States',
    city: 'Stanford, CA',
    worldRank: 3,
    avgStipend: '$51,000 / Year + Full Tuition & Health Insurance',
    topFields: ['Artificial Intelligence', 'Structural Biology', 'Materials Science'],
    portalUrl: 'https://gradadmissions.stanford.edu',
    lastUpdated: 'Today'
  }
];

export default function App() {
  // Navigation Mode: 'search' | 'map_dashboard' | 'subject_analytics' | 'apply'
  const [activeMode, setActiveMode] = useState<DashboardMode>('search');

  // Positions state
  const [positions, setPositions] = useState<PhDPosition[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_POSITIONS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error(e);
    }
    return INITIAL_POSITIONS;
  });

  // User Account state
  const [currentUser, setCurrentUser] = useState<UserAccount>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_USER);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return {
      id: 'guest-1',
      name: 'Guest Applicant',
      email: 'applicant@university.edu',
      authMethod: 'guest',
      isVerified: false,
      candidateProfile: {
        fullName: 'Academic Applicant',
        email: 'applicant@university.edu',
        currentInstitution: 'University of Science',
        currentDegree: 'Master of Science in Computer Science',
        gpa: '3.92 / 4.00',
        researchInterests: ['Machine Learning', 'Computer Vision', 'Scalable Systems'],
        skills: ['Python', 'PyTorch', 'TypeScript', 'LaTeX', 'Mathematical Modeling'],
        fullCvText: 'Master student with top thesis honors in machine learning models and empirical optimization.'
      },
      storedSOPs: [],
      recommendations: []
    };
  });

  // Candidate Profile convenience state
  const candidateProfile = currentUser.candidateProfile;

  // Tracked lab sites
  const [trackedSites, setTrackedSites] = useState<TrackedLabSite[]>(DEFAULT_TRACKED_SITES);

  // Aggregator sources
  const [aggregators, setAggregators] = useState<AggregatorSource[]>(DEFAULT_AGGREGATORS);

  // Universities database
  const [universities, setUniversities] = useState<UniversityRecord[]>(COMPREHENSIVE_UNIVERSITIES);

  // Selected Position ID
  const [selectedId, setSelectedId] = useState<string | null>(() => INITIAL_POSITIONS[0]?.id || null);

  // Active Genre Tab
  const [activeGenre, setActiveGenre] = useState<DiscoveryGenre>('user_tracked');

  // Filters State
  const [filters, setFilters] = useState<SearchFilters>({
    keyword: '',
    country: 'All Countries',
    subjectField: 'All Fields',
    fundingStatus: 'all',
    applicationStatus: 'all',
    onlyShortlisted: false,
  });

  // Web search loading state
  const [isSearchingWeb, setIsSearchingWeb] = useState(false);

  // Modals state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isCVModalOpen, setIsCVModalOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isContactAdminModalOpen, setIsContactAdminModalOpen] = useState(false);
  const [isTrackedSitesModalOpen, setIsTrackedSitesModalOpen] = useState(false);
  const [isAggregatorsModalOpen, setIsAggregatorsModalOpen] = useState(false);
  const [isUniversityModalOpen, setIsUniversityModalOpen] = useState(false);

  // Auto-save positions
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_POSITIONS, JSON.stringify(positions));
    } catch (e) {
      console.error(e);
    }
  }, [positions]);

  // Auto-save user account
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(currentUser));
    } catch (e) {
      console.error(e);
    }
  }, [currentUser]);

  // Handlers
  const handleUpdatePosition = (updated: PhDPosition) => {
    setPositions((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
  };

  const handleAddPosition = (newPos: PhDPosition) => {
    setPositions((prev) => [newPos, ...prev]);
    setSelectedId(newPos.id);
    setActiveGenre(newPos.genre);
  };

  const handleDeletePosition = (id: string) => {
    setPositions((prev) => prev.filter((p) => p.id !== id));
    if (selectedId === id) {
      const remaining = positions.filter((p) => p.id !== id);
      setSelectedId(remaining[0]?.id || null);
    }
  };

  const handleToggleShortlist = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setPositions((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, isShortlisted: !p.isShortlisted, status: !p.isShortlisted ? 'shortlisted' : p.status }
          : p
      )
    );
  };

  const handleTriggerWebSearch = async () => {
    setIsSearchingWeb(true);
    try {
      const res = await fetch('/api/gemini/search-phd', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: filters.keyword,
          country: filters.country !== 'All Countries' ? filters.country : '',
          subjectField: filters.subjectField !== 'All Fields' ? filters.subjectField : '',
        }),
      });
      const data = await res.json();

      if (data.success && Array.isArray(data.results)) {
        const newItems: PhDPosition[] = data.results.map((item: any, idx: number) => ({
          ...item,
          id: `phd-web-${Date.now()}-${idx}`,
          genre: 'web_search',
          isShortlisted: false,
          addedAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }));

        setPositions((prev) => [...newItems, ...prev]);
        if (newItems.length > 0) {
          setSelectedId(newItems[0].id);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSearchingWeb(false);
    }
  };

  const handleImportData = (newPositions: PhDPosition[], newProfile: CandidateProfile | null) => {
    setPositions(newPositions);
    if (newProfile) {
      setCurrentUser((u) => ({ ...u, candidateProfile: newProfile }));
    }
    if (newPositions.length > 0) {
      setSelectedId(newPositions[0].id);
    }
  };

  const watchlistPositions = positions.filter((p) => p.isShortlisted || p.genre === 'watchlist');
  const currentPosition = positions.find((p) => p.id === selectedId) || null;

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-100 flex flex-col justify-between">
      
      <div>
        {/* HEADER */}
        <Header
          positions={positions}
          activeMode={activeMode}
          onSwitchMode={(mode) => setActiveMode(mode)}
          searchTerm={filters.keyword}
          onSearchChange={(val) => setFilters((f) => ({ ...f, keyword: val }))}
          onOpenAddModal={() => setIsAddModalOpen(true)}
          onOpenAuthModal={() => setIsAuthModalOpen(true)}
          onOpenUniversityModal={() => setIsUniversityModalOpen(true)}
          onOpenContactAdminModal={() => setIsContactAdminModalOpen(true)}
          onOpenExportModal={() => setIsExportModalOpen(true)}
          currentUser={currentUser}
        />

        {/* MODE SWITCH ROUTING */}
        {activeMode === 'search' && (
          <div className="max-w-7xl w-full mx-auto flex flex-col lg:flex-row overflow-hidden shadow-xs">
            {/* LEFT COLUMN: SIDEBAR */}
            <Sidebar
              positions={positions}
              selectedId={selectedId}
              onSelectPosition={(id) => setSelectedId(id)}
              activeGenre={activeGenre}
              onChangeGenre={(g) => setActiveGenre(g)}
              filters={filters}
              onUpdateFilters={(f) => setFilters((prev) => ({ ...prev, ...f }))}
              onToggleShortlist={handleToggleShortlist}
              onTriggerWebSearch={handleTriggerWebSearch}
              isSearchingWeb={isSearchingWeb}
              onOpenTrackedSitesModal={() => setIsTrackedSitesModalOpen(true)}
              onOpenAggregatorsModal={() => setIsAggregatorsModalOpen(true)}
            />

            {/* RIGHT COLUMN: POSITION DETAIL */}
            <PositionDetail
              position={currentPosition}
              candidateProfile={candidateProfile}
              onUpdatePosition={handleUpdatePosition}
              onDeletePosition={handleDeletePosition}
              onOpenCVModal={() => setIsCVModalOpen(true)}
            />
          </div>
        )}

        {activeMode === 'map_dashboard' && (
          <GlobalMapDashboard
            positions={positions}
            onSelectPosition={(pos) => {
              setSelectedId(pos.id);
              setActiveMode('search');
            }}
            onFilterByCountry={(country) => {
              setFilters((prev) => ({ ...prev, selectedCountry: country }));
              setActiveMode('search');
            }}
          />
        )}

        {activeMode === 'subject_analytics' && (
          <SubjectAnalyticsDashboard positions={positions} />
        )}

        {activeMode === 'apply' && (
          <ApplyWizardPage
            watchlistPositions={watchlistPositions}
            currentUser={currentUser}
            onUpdatePosition={handleUpdatePosition}
            onNavigateToSearch={() => setActiveMode('search')}
          />
        )}
      </div>

      {/* FOOTER & SYSTEM ADMIN CONTACT LINK */}
      <footer className="bg-slate-950 border-t border-slate-800/80 py-4 px-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div>
            PhD Application Tracker & AI Opportunity Finder • Online Hosted & GitHub Ready
          </div>
          <div className="flex items-center space-x-4 text-slate-400">
            <button
              onClick={() => setIsUniversityModalOpen(true)}
              className="hover:text-white transition underline"
            >
              Universities Directory
            </button>
            <button
              onClick={() => setIsTrackedSitesModalOpen(true)}
              className="hover:text-white transition underline"
            >
              My Tracked Lab Triggers
            </button>
            <button
              onClick={() => setIsContactAdminModalOpen(true)}
              className="text-amber-400 hover:text-amber-300 font-semibold transition underline"
            >
              Contact System Admin / Support
            </button>
          </div>
        </div>
      </footer>

      {/* MODALS */}
      <AddPositionModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddPosition={handleAddPosition}
      />

      <CVManagerModal
        isOpen={isCVModalOpen}
        onClose={() => setIsCVModalOpen(false)}
        candidateProfile={candidateProfile}
        onSaveProfile={(prof) => setCurrentUser((u) => ({ ...u, candidateProfile: prof }))}
      />

      <ExportImportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        positions={positions}
        candidateProfile={candidateProfile}
        onImportData={handleImportData}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        currentUser={currentUser}
        onUpdateUser={(updated) => setCurrentUser(updated)}
      />

      <ContactAdminModal
        isOpen={isContactAdminModalOpen}
        onClose={() => setIsContactAdminModalOpen(false)}
        userEmail={currentUser.email}
      />

      <TrackedSitesModal
        isOpen={isTrackedSitesModalOpen}
        onClose={() => setIsTrackedSitesModalOpen(false)}
        trackedSites={trackedSites}
        onAddTrackedSite={(site) => setTrackedSites((prev) => [site, ...prev])}
        onRemoveTrackedSite={(id) => setTrackedSites((prev) => prev.filter((s) => s.id !== id))}
      />

      <AggregatorsModal
        isOpen={isAggregatorsModalOpen}
        onClose={() => setIsAggregatorsModalOpen(false)}
        aggregators={aggregators}
        onToggleAggregator={(id) =>
          setAggregators((prev) =>
            prev.map((a) => (a.id === id ? { ...a, active: !a.active } : a))
          )
        }
        onAddAggregator={(newAgg) => setAggregators((prev) => [newAgg, ...prev])}
      />

      <UniversityDatabaseModal
        isOpen={isUniversityModalOpen}
        onClose={() => setIsUniversityModalOpen(false)}
        universities={universities}
        onAddUniversity={(newUni) => setUniversities((prev) => [newUni, ...prev])}
      />

    </div>
  );
}

