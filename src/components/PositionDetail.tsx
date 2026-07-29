import React, { useState } from 'react';
import {
  GraduationCap,
  Building2,
  MapPin,
  Calendar,
  Coins,
  Clock,
  ExternalLink,
  Star,
  FileText,
  UserCheck,
  Mail,
  BookOpen,
  Sparkles,
  CheckCircle2,
  RefreshCw,
  MessageSquare,
  Edit,
  Trash2,
  Share2,
  Copy,
  Check,
  Search
} from 'lucide-react';
import { PhDPosition, ApplicationStatus, CandidateProfile } from '../types';
import { AIApplicationHelper } from './AIApplicationHelper';

interface PositionDetailProps {
  position: PhDPosition | null;
  candidateProfile: CandidateProfile | null;
  onUpdatePosition: (updated: PhDPosition) => void;
  onDeletePosition: (id: string) => void;
  onOpenCVModal: () => void;
}

export const PositionDetail: React.FC<PositionDetailProps> = ({
  position,
  candidateProfile,
  onUpdatePosition,
  onDeletePosition,
  onOpenCVModal,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'procedure' | 'lab' | 'publications' | 'ai_helper' | 'notes'>('overview');
  const [isFetchingPubs, setIsFetchingPubs] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  if (!position) {
    return (
      <main className="flex-1 bg-slate-950 flex items-center justify-center p-8 text-center min-h-[500px]">
        <div className="max-w-md space-y-3">
          <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center mx-auto text-slate-500 border border-slate-800">
            <GraduationCap className="w-8 h-8 stroke-1" />
          </div>
          <h2 className="text-base font-bold text-slate-300">No Position Selected</h2>
          <p className="text-xs text-slate-500">
            Select a PhD program from the left column to view application requirements, professor details, lab publications, and AI SOP/Outreach helper.
          </p>
        </div>
      </main>
    );
  }

  const handleStatusChange = (newStatus: ApplicationStatus) => {
    onUpdatePosition({
      ...position,
      status: newStatus,
      updatedAt: new Date().toISOString(),
    });
  };

  const handleToggleShortlist = () => {
    onUpdatePosition({
      ...position,
      isShortlisted: !position.isShortlisted,
      updatedAt: new Date().toISOString(),
    });
  };

  const handleFetchLiveArticles = async () => {
    if (!position.professor?.name) return;
    setIsFetchingPubs(true);
    try {
      const res = await fetch('/api/gemini/fetch-lab-articles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          professorName: position.professor.name,
          university: position.university,
          researchFocus: position.professor.researchInterests?.join(', ') || position.subjectField,
        }),
      });
      const data = await res.json();
      if (data.success && Array.isArray(data.publications)) {
        onUpdatePosition({
          ...position,
          professor: {
            ...position.professor,
            recentPublications: data.publications,
          },
        });
      }
    } catch (err) {
      console.error('Failed to fetch live articles:', err);
    } finally {
      setIsFetchingPubs(false);
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(position.procedure?.portalUrl || window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <main className="flex-1 bg-slate-950 flex flex-col h-auto lg:h-[calc(100vh-57px)] overflow-y-auto text-slate-200">
      
      {/* 1. TOP HEADER & METADATA BAR */}
      <div className="bg-slate-900 border-b border-slate-800 p-4 sm:p-6 shadow-md">
        
        {/* Breadcrumb / Top actions */}
        <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
          <div className="flex items-center space-x-2">
            <span className="bg-indigo-500/10 text-indigo-300 font-semibold px-2.5 py-0.5 rounded-md border border-indigo-500/20">
              {position.subjectField}
            </span>
            {position.subField && (
              <span className="text-slate-500">/ {position.subField}</span>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleCopyLink}
              className="flex items-center space-x-1 text-slate-300 hover:text-white transition text-xs font-medium bg-slate-800 hover:bg-slate-700 px-2 py-1 rounded border border-slate-700"
              title="Copy link to portal"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5 text-slate-400" />}
              <span>{copiedLink ? 'Copied' : 'Share'}</span>
            </button>

            <button
              onClick={() => onDeletePosition(position.id)}
              className="text-slate-500 hover:text-rose-400 p-1 rounded transition"
              title="Delete Position"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Title & Shortlist Star */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <h1 className="text-lg sm:text-xl font-extrabold text-slate-100 leading-snug">
            {position.title}
          </h1>

          <button
            onClick={handleToggleShortlist}
            className={`p-2 rounded-xl border transition cursor-pointer flex-shrink-0 ${
              position.isShortlisted
                ? 'bg-amber-500/20 border-amber-500/40 text-amber-300 fill-amber-400'
                : 'bg-slate-800 border-slate-700 text-slate-500 hover:text-amber-400'
            }`}
            title={position.isShortlisted ? 'Shortlisted' : 'Add to shortlist'}
          >
            <Star className={`w-5 h-5 ${position.isShortlisted ? 'fill-amber-400' : ''}`} />
          </button>
        </div>

        {/* University & Department */}
        <div className="flex flex-wrap items-center gap-y-1.5 gap-x-4 text-xs sm:text-sm text-slate-300 mb-4">
          <div className="flex items-center space-x-1.5 font-bold text-slate-100">
            <Building2 className="w-4 h-4 text-indigo-400" />
            <span>{position.university}</span>
          </div>

          <div className="flex items-center space-x-1.5 text-slate-400">
            <MapPin className="w-4 h-4 text-slate-500" />
            <span>{position.city ? `${position.city}, ${position.country}` : position.country}</span>
          </div>

          {position.department && (
            <div className="text-slate-400 truncate max-w-md">
              • {position.department}
            </div>
          )}
        </div>

        {/* Highlight Metadata Badges Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs pt-3 border-t border-slate-800">
          
          {/* Funding Status */}
          <div className="bg-slate-950/60 border border-slate-800 rounded-lg p-2 flex flex-col">
            <span className="text-[10px] text-slate-500 font-medium uppercase">Funding</span>
            <span className="font-bold text-slate-200 truncate">
              {position.fundingStatus === 'fully_funded'
                ? 'Fully Funded'
                : position.fundingStatus === 'stipend_tuition'
                ? 'Stipend + Tuition'
                : 'Partial / Fellowship'}
            </span>
          </div>

          {/* Deadline */}
          <div className="bg-slate-950/60 border border-slate-800 rounded-lg p-2 flex flex-col">
            <span className="text-[10px] text-slate-500 font-medium uppercase">Deadline</span>
            <span className="font-bold text-slate-200 truncate">
              {position.procedure?.deadline || 'Rolling Application'}
            </span>
          </div>

          {/* Duration */}
          <div className="bg-slate-950/60 border border-slate-800 rounded-lg p-2 flex flex-col">
            <span className="text-[10px] text-slate-500 font-medium uppercase">Duration</span>
            <span className="font-bold text-slate-200 truncate">{position.duration || '3–4 Years'}</span>
          </div>

          {/* Application Status Dropdown */}
          <div className="bg-slate-950/60 border border-slate-800 rounded-lg p-1.5 flex flex-col justify-center">
            <span className="text-[10px] text-slate-500 font-medium uppercase">My Application Stage</span>
            <select
              value={position.status}
              onChange={(e) => handleStatusChange(e.target.value as ApplicationStatus)}
              className="bg-slate-900 border border-slate-700 text-slate-200 font-bold text-xs rounded px-1.5 py-0.5 focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
            >
              <option value="discovered" className="bg-slate-900 text-slate-200">Discovered</option>
              <option value="shortlisted" className="bg-slate-900 text-slate-200">Shortlisted</option>
              <option value="preparing" className="bg-slate-900 text-slate-200">Preparing Application</option>
              <option value="contacted_professor" className="bg-slate-900 text-slate-200">Contacted Professor</option>
              <option value="submitted" className="bg-slate-900 text-slate-200">Submitted</option>
              <option value="interviewing" className="bg-slate-900 text-slate-200">Interviewing</option>
              <option value="offer" className="bg-slate-900 text-slate-200">🎉 Offer Received</option>
              <option value="rejected" className="bg-slate-900 text-slate-200">Rejected / Archived</option>
            </select>
          </div>

        </div>

        {/* Direct Apply Button */}
        {position.procedure?.portalUrl && (
          <div className="mt-3 flex justify-end">
            <a
              href={position.procedure.portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-4 py-2 rounded-lg shadow-md transition"
            >
              <span>Visit Official Application Portal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        )}

      </div>

      {/* 2. NAVIGATION TABS */}
      <div className="bg-slate-900 border-b border-slate-800 px-4 sm:px-6 sticky top-0 z-20">
        <div className="flex space-x-2 sm:space-x-4 overflow-x-auto text-xs font-bold text-slate-400">
          
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-3 border-b-2 transition flex items-center space-x-1.5 flex-shrink-0 ${
              activeTab === 'overview'
                ? 'border-indigo-500 text-indigo-400'
                : 'border-transparent hover:text-slate-200'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Overview & Requirements</span>
          </button>

          <button
            onClick={() => setActiveTab('procedure')}
            className={`py-3 border-b-2 transition flex items-center space-x-1.5 flex-shrink-0 ${
              activeTab === 'procedure'
                ? 'border-indigo-500 text-indigo-400'
                : 'border-transparent hover:text-slate-200'
            }`}
          >
            <UserCheck className="w-4 h-4" />
            <span>Application Procedure</span>
          </button>

          <button
            onClick={() => setActiveTab('lab')}
            className={`py-3 border-b-2 transition flex items-center space-x-1.5 flex-shrink-0 ${
              activeTab === 'lab'
                ? 'border-indigo-500 text-indigo-400'
                : 'border-transparent hover:text-slate-200'
            }`}
          >
            <Mail className="w-4 h-4" />
            <span>Lab & Professor</span>
          </button>

          <button
            onClick={() => setActiveTab('publications')}
            className={`py-3 border-b-2 transition flex items-center space-x-1.5 flex-shrink-0 ${
              activeTab === 'publications'
                ? 'border-indigo-500 text-indigo-400'
                : 'border-transparent hover:text-slate-200'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Lab Papers ({position.professor?.recentPublications?.length || 0})</span>
          </button>

          <button
            onClick={() => setActiveTab('ai_helper')}
            className={`py-3 border-b-2 transition flex items-center space-x-1.5 flex-shrink-0 ${
              activeTab === 'ai_helper'
                ? 'border-indigo-600 text-indigo-600 bg-indigo-50/50 px-2 rounded-t'
                : 'border-transparent text-indigo-600 hover:text-indigo-800'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>AI Application Helper</span>
          </button>

          <button
            onClick={() => setActiveTab('notes')}
            className={`py-3 border-b-2 transition flex items-center space-x-1.5 flex-shrink-0 ${
              activeTab === 'notes'
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Notes</span>
          </button>

        </div>
      </div>

      {/* 3. TAB CONTENT PANES */}
      <div className="p-4 sm:p-6 space-y-6 flex-1">
        
        {/* TAB 1: OVERVIEW & REQUIREMENTS */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            
            {/* Description */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 shadow-2xs space-y-2">
              <h3 className="font-bold text-slate-800 text-sm">Program & Project Overview</h3>
              <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-line">
                {position.description}
              </p>
            </div>

            {/* Key Responsibilities */}
            {position.keyResponsibilities && position.keyResponsibilities.length > 0 && (
              <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 shadow-2xs space-y-2">
                <h3 className="font-bold text-slate-800 text-sm">Key Responsibilities</h3>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {position.keyResponsibilities.map((resp, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <span className="text-indigo-500 font-bold">•</span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Admission Requirements Card */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 shadow-2xs space-y-4">
              <h3 className="font-bold text-slate-800 text-sm">Eligibility & Admission Requirements</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/80">
                  <span className="text-slate-400 uppercase font-semibold text-[10px] block mb-0.5">Minimum Degree</span>
                  <span className="font-bold text-slate-800">{position.requirements?.minDegree || 'MSc'}</span>
                </div>

                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/80">
                  <span className="text-slate-400 uppercase font-semibold text-[10px] block mb-0.5">GPA Requirement</span>
                  <span className="font-bold text-slate-800">{position.requirements?.gpaRequirement || 'Standard distinction'}</span>
                </div>

                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/80">
                  <span className="text-slate-400 uppercase font-semibold text-[10px] block mb-0.5">Language Proficiency</span>
                  <span className="font-bold text-slate-800">{position.requirements?.languageRequirements || 'Fluent English'}</span>
                </div>

                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200/80">
                  <span className="text-slate-400 uppercase font-semibold text-[10px] block mb-0.5">GRE Requirements</span>
                  <span className="font-bold text-slate-800">{position.requirements?.greRequirement || 'Not required'}</span>
                </div>

              </div>

              {/* Documents Required */}
              {position.requirements?.documentsNeeded && (
                <div className="pt-2">
                  <span className="font-bold text-slate-700 text-xs block mb-2">Required Application Documents:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {position.requirements.documentsNeeded.map((doc, i) => (
                      <span
                        key={i}
                        className="bg-indigo-50 text-indigo-700 border border-indigo-200/80 text-xs px-2.5 py-1 rounded-md font-medium"
                      >
                        ✓ {doc}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Funding Details */}
              {position.fundingDetails && (
                <div className="pt-2 border-t border-slate-100">
                  <span className="font-bold text-slate-700 text-xs block mb-1">Funding & Stipend Breakdown:</span>
                  <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-200">
                    {position.fundingDetails}
                  </p>
                </div>
              )}
            </div>

          </div>
        )}

        {/* TAB 2: APPLICATION PROCEDURE */}
        {activeTab === 'procedure' && (
          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 shadow-2xs space-y-4">
              <h3 className="font-bold text-slate-800 text-sm">Step-by-Step Application Procedure</h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <span className="text-slate-400 text-[10px] uppercase font-semibold block">Application Fee</span>
                  <span className="font-bold text-slate-800">{position.procedure?.applicationFee || 'None'}</span>
                </div>

                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <span className="text-slate-400 text-[10px] uppercase font-semibold block">Deadline Type</span>
                  <span className="font-bold text-slate-800">
                    {position.procedure?.isRolling ? 'Rolling Admission' : 'Fixed Deadline'}
                  </span>
                </div>

                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                  <span className="text-slate-400 text-[10px] uppercase font-semibold block">Contact Email</span>
                  <span className="font-bold text-slate-800 truncate">
                    {position.procedure?.contactEmail || 'admissions@university.edu'}
                  </span>
                </div>
              </div>

              {/* Steps List */}
              {position.procedure?.steps && position.procedure.steps.length > 0 && (
                <div className="space-y-2 pt-2">
                  <span className="font-bold text-slate-800 text-xs block">Instructions:</span>
                  <div className="space-y-2">
                    {position.procedure.steps.map((step, idx) => (
                      <div key={idx} className="flex items-start space-x-3 text-xs p-2.5 bg-slate-50 rounded-lg border border-slate-200/80">
                        <span className="w-5 h-5 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center text-[10px] flex-shrink-0">
                          {idx + 1}
                        </span>
                        <span className="text-slate-700 font-medium leading-relaxed">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* External Portal */}
              {position.procedure?.portalUrl && (
                <div className="pt-2">
                  <a
                    href={position.procedure.portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-4 py-2.5 rounded-lg shadow transition"
                  >
                    <span>Open Application Portal ({position.university})</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: LAB & PROFESSOR */}
        {activeTab === 'lab' && (
          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 shadow-2xs space-y-4">
              <div className="flex items-start justify-between border-b border-slate-100 pb-3">
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base flex items-center space-x-2">
                    <a
                      href={position.professor?.googleScholarUrl || `https://scholar.google.com/scholar?q=${encodeURIComponent((position.professor?.name || '') + ' ' + position.university)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-600 hover:text-indigo-800 hover:underline flex items-center space-x-1"
                      title="Click to view Professor's Google Scholar & Research Page"
                    >
                      <span>{position.professor?.name || 'Principal Investigator'}</span>
                      <ExternalLink className="w-4 h-4 text-indigo-500" />
                    </a>
                  </h3>
                  <p className="text-xs text-indigo-600 font-medium">
                    {position.professor?.title || 'Professor / Lab Director'}
                  </p>
                </div>

                <div className="flex items-center space-x-2">
                  {position.professor?.googleScholarUrl ? (
                    <a
                      href={position.professor.googleScholarUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 px-2.5 py-1.5 rounded-lg text-xs font-bold transition"
                    >
                      <GraduationCap className="w-3.5 h-3.5 text-indigo-600" />
                      <span>Google Scholar</span>
                    </a>
                  ) : (
                    <a
                      href={`https://scholar.google.com/scholar?q=${encodeURIComponent((position.professor?.name || '') + ' ' + position.university)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 px-2.5 py-1.5 rounded-lg text-xs font-bold transition"
                    >
                      <Search className="w-3.5 h-3.5 text-indigo-600" />
                      <span>Search Scholar</span>
                    </a>
                  )}

                  {position.professor?.email && (
                    <a
                      href={`mailto:${position.professor.email}`}
                      className="flex items-center space-x-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 px-3 py-1.5 rounded-lg text-xs font-semibold transition"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Email Prof</span>
                    </a>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-slate-400 text-[10px] font-semibold uppercase block">Lab / Group Name</span>
                  {position.professor?.labWebsite ? (
                    <a
                      href={position.professor.labWebsite}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-indigo-600 hover:underline flex items-center space-x-1"
                    >
                      <span>{position.professor.labName}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="font-bold text-slate-800">{position.professor?.labName || 'Research Group'}</span>
                  )}
                </div>

                <div>
                  <span className="text-slate-400 text-[10px] font-semibold uppercase block">Lab Location / Address</span>
                  <span className="font-bold text-slate-800">{position.professor?.labAddress || position.university}</span>
                </div>
              </div>

              {/* Research Interests */}
              {position.professor?.researchInterests && (
                <div>
                  <span className="font-bold text-slate-700 text-xs block mb-1.5">Lab Research Focus Areas:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {position.professor.researchInterests.map((interest, idx) => (
                      <span
                        key={idx}
                        className="bg-slate-100 text-slate-800 text-xs px-2.5 py-1 rounded-md font-medium border border-slate-200"
                      >
                        🔬 {interest}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Links */}
              <div className="flex items-center space-x-3 pt-2 text-xs">
                {position.professor?.labWebsite && (
                  <a
                    href={position.professor.labWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 hover:underline font-semibold flex items-center space-x-1"
                  >
                    <span>Lab Page</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}

                {position.professor?.googleScholarUrl && (
                  <a
                    href={position.professor.googleScholarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 hover:underline font-semibold flex items-center space-x-1"
                  >
                    <span>Google Scholar Profile</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: LAB PUBLICATIONS */}
        {activeTab === 'publications' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-slate-800 text-sm">
                  Recent Lab Publications & Scraped Articles
                </h3>
                <p className="text-xs text-slate-500">
                  Referencing these in your SOP & cold email significantly boosts response rates.
                </p>
              </div>

              <button
                onClick={handleFetchLiveArticles}
                disabled={isFetchingPubs}
                className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center space-x-1.5 transition shadow-sm cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isFetchingPubs ? 'animate-spin' : ''}`} />
                <span>Fetch Live Lab Articles via AI</span>
              </button>
            </div>

            {position.professor?.recentPublications && position.professor.recentPublications.length > 0 ? (
              <div className="space-y-3">
                {position.professor.recentPublications.map((pub) => {
                  const googleScholarPaperUrl = `https://scholar.google.com/scholar?q=${encodeURIComponent(pub.title + ' ' + (position.professor?.name || ''))}`;
                  const paperDirectUrl = pub.doiOrUrl || googleScholarPaperUrl;

                  return (
                    <div
                      key={pub.id}
                      className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs space-y-3 text-xs relative group transition hover:border-indigo-300 hover:shadow-md"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-bold text-slate-900 text-sm leading-snug">
                          {pub.title}
                        </h4>
                        <span className="bg-indigo-50 text-indigo-700 border border-indigo-200 font-extrabold px-2 py-0.5 rounded text-[10px] flex-shrink-0">
                          {pub.year}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center justify-between text-indigo-600 font-semibold text-[11px] gap-2">
                        <span>{pub.journalOrConference} {pub.citations ? `• ${pub.citations} Citations` : ''}</span>

                        {/* Paper Action Buttons */}
                        <div className="flex items-center space-x-2">
                          {pub.doiOrUrl && (
                            <a
                              href={pub.doiOrUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded text-[10px] flex items-center space-x-1 shadow-xs transition"
                            >
                              <FileText className="w-3 h-3" />
                              <span>Open PDF / Article</span>
                            </a>
                          )}

                          <a
                            href={googleScholarPaperUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 font-bold rounded text-[10px] flex items-center space-x-1 transition"
                            title="Search Google Scholar for full text, PDF or citations"
                          >
                            <Search className="w-3 h-3 text-indigo-600" />
                            <span>Search Scholar</span>
                          </a>
                        </div>
                      </div>

                      <p className="text-slate-600 leading-relaxed bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                        <strong>Summary:</strong> {pub.summary}
                      </p>

                      {pub.keyTakeaway && (
                        <p className="text-emerald-800 bg-emerald-50 p-2.5 rounded-lg border border-emerald-100 font-medium">
                          💡 <strong>Key Takeaway for Applicant:</strong> {pub.keyTakeaway}
                        </p>
                      )}

                      {/* Hover Paper Preview Overlay */}
                      <div className="hidden group-hover:block absolute left-4 right-4 bottom-full mb-2 bg-slate-900 text-white p-3.5 rounded-xl border border-slate-700 shadow-2xl z-30 pointer-events-none">
                        <div className="flex items-center justify-between text-[10px] text-amber-400 font-bold mb-1">
                          <span>Paper Preview ({pub.journalOrConference})</span>
                          <span>{pub.citations || 0} Citations</span>
                        </div>
                        <div className="text-xs font-bold text-slate-100 line-clamp-2 mb-1">{pub.title}</div>
                        <div className="text-[11px] text-slate-300 line-clamp-2">{pub.summary}</div>
                        <div className="mt-2 text-[10px] text-emerald-400 font-semibold flex items-center justify-between">
                          <span>Click to read paper on publisher or Google Scholar</span>
                          <ExternalLink className="w-3 h-3" />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="bg-slate-50 border border-dashed border-slate-300 rounded-xl p-8 text-center space-y-2">
                <BookOpen className="w-8 h-8 text-slate-400 mx-auto" />
                <p className="text-xs font-medium text-slate-600">No publications listed yet</p>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  Click "Fetch Live Lab Articles via AI" to scrape recent papers by Prof. {position.professor?.name}.
                </p>
              </div>
            )}
          </div>
        )}

        {/* TAB 5: AI APPLICATION HELPER */}
        {activeTab === 'ai_helper' && (
          <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 shadow-2xs">
            <AIApplicationHelper
              position={position}
              candidateProfile={candidateProfile}
              onUpdatePosition={onUpdatePosition}
              onOpenCVModal={onOpenCVModal}
            />
          </div>
        )}

        {/* TAB 6: PERSONAL NOTES */}
        {activeTab === 'notes' && (
          <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 shadow-2xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-800 text-sm">Personal Notes for {position.university}</h3>
              <span className="text-xs text-slate-400">Auto-saved</span>
            </div>

            <textarea
              value={position.userNotes || ''}
              onChange={(e) => onUpdatePosition({ ...position, userNotes: e.target.value })}
              placeholder="Jot down interview questions, professor responses, scholarship codes, or deadlines..."
              rows={10}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-800 leading-relaxed focus:ring-1 focus:ring-indigo-500 focus:outline-none"
            />
          </div>
        )}

      </div>

    </main>
  );
};
