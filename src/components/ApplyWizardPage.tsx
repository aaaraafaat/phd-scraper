import React, { useState } from 'react';
import { PhDPosition, UserAccount } from '../types';
import { 
  CheckCircle2, 
  FileText, 
  Download, 
  Send, 
  ExternalLink, 
  Sparkles, 
  Upload, 
  HelpCircle, 
  ArrowRight, 
  ArrowLeft, 
  Building2, 
  Mail, 
  GraduationCap, 
  ShieldCheck, 
  Layers,
  Copy,
  Check
} from 'lucide-react';

interface ApplyWizardPageProps {
  watchlistPositions: PhDPosition[];
  currentUser: UserAccount;
  onUpdatePosition: (updated: PhDPosition) => void;
  onNavigateToSearch: () => void;
}

export const ApplyWizardPage: React.FC<ApplyWizardPageProps> = ({
  watchlistPositions,
  currentUser,
  onUpdatePosition,
  onNavigateToSearch
}) => {
  const [selectedPosId, setSelectedPosId] = useState<string>(
    watchlistPositions.length > 0 ? watchlistPositions[0].id : ''
  );
  
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [showIlovePdfFrame, setShowIlovePdfFrame] = useState<boolean>(false);

  // Local state for Step 1 Documents
  const [hasMergedTranscripts, setHasMergedTranscripts] = useState<boolean>(false);
  const [mergedPdfName, setMergedPdfName] = useState<string>('Academic_Transcripts_And_Certificates_Merged.pdf');

  // Local state for Step 2 SOP
  const [sopDraft, setSopDraft] = useState<string>('');
  const [isGeneratingSOP, setIsGeneratingSOP] = useState<boolean>(false);

  // Local state for Step 3 Recommendation Letters
  const [rec1Ready, setRec1Ready] = useState<boolean>(true);
  const [rec2Ready, setRec2Ready] = useState<boolean>(false);

  // Local state for Step 4 Lab Review
  const [hasReviewedProfPapers, setHasReviewedProfPapers] = useState<boolean>(true);
  const [hasVerifiedDeadlines, setHasVerifiedDeadlines] = useState<boolean>(true);

  // Copy feedback
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  const activePosition = watchlistPositions.find((p) => p.id === selectedPosId) || watchlistPositions[0] || null;

  if (!activePosition) {
    return (
      <div className="min-h-[calc(100vh-60px)] bg-slate-950 flex flex-col items-center justify-center p-8 text-center text-slate-300">
        <div className="w-16 h-16 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-center text-slate-500 mb-4">
          <GraduationCap className="w-8 h-8 stroke-1" />
        </div>
        <h2 className="text-xl font-bold text-white mb-2">Your Application Watchlist is Currently Empty</h2>
        <p className="text-xs text-slate-400 max-w-md mb-6">
          Add PhD positions to your Watchlist or Shortlist from the Search & Discovery page to launch the step-by-step Application Package Preparation Wizard.
        </p>
        <button
          onClick={onNavigateToSearch}
          className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2.5 px-6 rounded-xl transition shadow-lg flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Search & Discover Positions</span>
        </button>
      </div>
    );
  }

  const handleGenerateSOPWithAI = async () => {
    setIsGeneratingSOP(true);
    try {
      const res = await fetch('/api/sop/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          position: activePosition,
          candidateProfile: currentUser.candidateProfile
        })
      });
      const data = await res.json();
      if (data.sopText) {
        setSopDraft(data.sopText);
        const updated = { ...activePosition, customSOPDraft: data.sopText };
        onUpdatePosition(updated);
      }
    } catch {
      const fallbackSOP = `STATEMENT OF PURPOSE / MOTIVATION LETTER

Target Program: ${activePosition.title}
University: ${activePosition.university}
Department: ${activePosition.department}
Professor / Lab: ${activePosition.professor.name} (${activePosition.professor.labName})

Dear Admissions Committee and ${activePosition.professor.name},

I am writing to express my strong candidacy for the doctoral researcher position in ${activePosition.subjectField} at ${activePosition.university}. Having reviewed your laboratory's recent work on "${activePosition.professor.recentPublications[0]?.title || 'advanced systems'}", I am convinced that my academic background and technical skills closely match your ongoing research agenda.

ACADEMIC BACKGROUND & TECHNICAL FIT:
During my previous studies at ${currentUser.candidateProfile.currentInstitution || 'my university'}, I developed substantial expertise in ${currentUser.candidateProfile.skills.join(', ') || 'algorithmic research and empirical evaluation'}. My GPA (${currentUser.candidateProfile.gpa || '3.9/4.0'}) and practical project work have prepared me to undertake rigorous independent research.

RESEARCH ALIGNMENT WITH ${activePosition.professor.name.toUpperCase()}'S LAB:
Your lab's focus on ${activePosition.professor.researchInterests.join(', ')} aligns directly with my goal of advancing state-of-the-art methodology. I am particularly eager to contribute to ${activePosition.description.slice(0, 150)}...

CONCLUSION:
I welcome the opportunity to discuss my qualifications and potential research contributions in an interview.

Sincerely,
${currentUser.candidateProfile.fullName || 'Applicant'}
Email: ${currentUser.candidateProfile.email}`;

      setSopDraft(fallbackSOP);
      const updated = { ...activePosition, customSOPDraft: fallbackSOP };
      onUpdatePosition(updated);
    } finally {
      setIsGeneratingSOP(false);
    }
  };

  const handleCopyOutreachEmail = () => {
    const text = `Subject: Inquiry regarding PhD Position in ${activePosition.title} - ${currentUser.candidateProfile.fullName}\n\nDear ${activePosition.professor.name},\n\nI hope this email finds you well.\n\nI am writing to express my keen interest in joining your research group (${activePosition.professor.labName}) as a PhD candidate. I recently reviewed your paper "${activePosition.professor.recentPublications[0]?.title || 'Research Paper'}" and found your approach directly relevant to my previous work.\n\nAttached please find my merged academic package (CV, Transcripts, and Statement of Purpose).\n\nBest regards,\n${currentUser.candidateProfile.fullName}\n${currentUser.candidateProfile.email}`;
    navigator.clipboard.writeText(text);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div className="min-h-[calc(100vh-60px)] bg-slate-950 text-slate-200 flex flex-col lg:flex-row">
      
      {/* LEFT SIDEBAR: WATCHLIST POSITION SELECTOR */}
      <aside className="w-full lg:w-80 bg-slate-900 border-r border-slate-800 p-4 space-y-3 flex-shrink-0">
        <div className="flex items-center justify-between pb-2 border-b border-slate-800">
          <div>
            <h2 className="font-bold text-white text-sm">Watchlist Positions</h2>
            <p className="text-[11px] text-slate-400">Select position to assemble package</p>
          </div>
          <span className="bg-indigo-600 text-white font-bold text-xs px-2 py-0.5 rounded-full">
            {watchlistPositions.length}
          </span>
        </div>

        <div className="space-y-2 overflow-y-auto max-h-[70vh]">
          {watchlistPositions.map((pos) => {
            const isSel = pos.id === activePosition.id;
            return (
              <button
                key={pos.id}
                onClick={() => { setSelectedPosId(pos.id); setCurrentStep(1); }}
                className={`w-full text-left p-3 rounded-xl border transition cursor-pointer ${
                  isSel
                    ? 'bg-indigo-600/20 border-indigo-500 text-white ring-1 ring-indigo-500/50 shadow-md'
                    : 'bg-slate-950 hover:bg-slate-800/80 border-slate-800 text-slate-300'
                }`}
              >
                <div className="text-[10px] font-semibold text-indigo-400 flex items-center justify-between">
                  <span>{pos.country}</span>
                  <span className="uppercase tracking-wider">{pos.fundingStatus.replace('_', ' ')}</span>
                </div>
                <div className="font-bold text-xs leading-snug line-clamp-2 mt-0.5">{pos.title}</div>
                <div className="text-[11px] text-slate-400 truncate mt-1">{pos.university}</div>
              </button>
            );
          })}
        </div>
      </aside>

      {/* MAIN CONTENT: STEP-BY-STEP APPLICATION PACKAGE WIZARD */}
      <main className="flex-1 p-4 sm:p-8 space-y-6 overflow-y-auto">
        
        {/* TOP BAR: Selected Target Position Metadata */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-xs font-semibold text-indigo-400 mb-1">
              <Building2 className="w-4 h-4" />
              <span>{activePosition.university}</span>
              <span className="text-slate-600">•</span>
              <span>{activePosition.department}</span>
            </div>
            <h1 className="text-lg sm:text-xl font-extrabold text-white leading-snug">
              {activePosition.title}
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Professor / Lab Head: <span className="text-slate-200 font-semibold">{activePosition.professor.name}</span> ({activePosition.professor.email})
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <a
              href={activePosition.procedure.portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl shadow transition flex items-center gap-1.5"
            >
              <span>Application Portal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* STEP PROGRESSION BAR */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs font-semibold">
          {[
            { step: 1, title: 'Step 1: Transcripts' },
            { step: 2, title: 'Step 2: SOP / Motivation' },
            { step: 3, title: 'Step 3: Recommendations' },
            { step: 4, title: 'Step 4: Lab & University' },
            { step: 5, title: 'Step 5: Package & Submit' }
          ].map((item) => {
            const isActive = currentStep === item.step;
            const isCompleted = currentStep > item.step;
            return (
              <button
                key={item.step}
                onClick={() => setCurrentStep(item.step)}
                className={`p-3 rounded-xl border transition text-left flex flex-col justify-between ${
                  isActive
                    ? 'bg-indigo-600 text-white border-indigo-500 shadow-md font-bold'
                    : isCompleted
                    ? 'bg-slate-900 border-slate-700 text-emerald-400'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] mb-1">
                  <span>STEP {item.step}</span>
                  {isCompleted && <CheckCircle2 className="w-3.5 h-3.5" />}
                </div>
                <div className="text-xs line-clamp-1">{item.title}</div>
              </button>
            );
          })}
        </div>

        {/* STEP DETAILS CARD */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
          
          {/* STEP 1: TRANSCRIPTS & CERTIFICATES */}
          {currentStep === 1 && (
            <div className="space-y-5">
              <div className="flex items-center space-x-3 pb-3 border-b border-slate-800">
                <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white">
                    Step 1: Academic Certificates & Transcripts Single Doc Merge
                  </h2>
                  <p className="text-xs text-slate-400">
                    Do you have your certificates and transcripts ready and merged into a single PDF document?
                  </p>
                </div>
              </div>

              <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-4">
                <div className="flex items-center justify-between">
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={hasMergedTranscripts}
                      onChange={(e) => setHasMergedTranscripts(e.target.checked)}
                      className="w-5 h-5 rounded bg-slate-800 border-slate-700 text-indigo-500 focus:ring-indigo-500"
                    />
                    <span className="text-sm font-bold text-white">
                      Yes, my BSc/MSc Degree Certificates, Grade Transcripts, and Mark Sheets are merged in one document.
                    </span>
                  </label>
                  {hasMergedTranscripts && (
                    <span className="bg-emerald-500/20 text-emerald-400 text-xs font-semibold px-3 py-1 rounded-full border border-emerald-500/30 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Ready
                    </span>
                  )}
                </div>

                {!hasMergedTranscripts && (
                  <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-xl space-y-3">
                    <p className="text-xs text-amber-200">
                      If not, open ILovePDF (or use our embedded tool) to merge your separate degree PDFs, semester mark sheets, and grade records into a single clean PDF document.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => setShowIlovePdfFrame(!showIlovePdfFrame)}
                        className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-4 py-2 rounded-lg text-xs transition"
                      >
                        {showIlovePdfFrame ? 'Hide ILovePDF Merger Frame' : 'Launch Embedded ILovePDF Tool'}
                      </button>
                      <a
                        href="https://www.ilovepdf.com/merge_pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-4 py-2 rounded-lg text-xs transition flex items-center gap-1 border border-slate-700"
                      >
                        <span>Open ILovePDF in New Tab</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>

                    {showIlovePdfFrame && (
                      <div className="mt-4 border border-slate-700 rounded-xl overflow-hidden bg-white h-[450px]">
                        <iframe
                          src="https://www.ilovepdf.com/merge_pdf"
                          title="ILovePDF Merger Tool"
                          className="w-full h-full border-none"
                        />
                      </div>
                    )}
                  </div>
                )}

                <div className="pt-2 border-t border-slate-800">
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Merged Document Filename</label>
                  <input
                    type="text"
                    value={mergedPdfName}
                    onChange={(e) => setMergedPdfName(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-white"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-3">
                <button
                  onClick={() => setCurrentStep(2)}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2.5 px-6 rounded-xl text-xs transition shadow flex items-center gap-2"
                >
                  <span>Proceed to Step 2: SOP / Motivation Letter</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: STATEMENT OF PURPOSE */}
          {currentStep === 2 && (
            <div className="space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-white">
                      Step 2: Statement of Purpose (SOP) & Motivation Letter
                    </h2>
                    <p className="text-xs text-slate-400">
                      Do you have your SOP or Motivation Letter ready? If not, generate a customized draft with AI and refine.
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleGenerateSOPWithAI}
                  disabled={isGeneratingSOP}
                  className="bg-gradient-to-r from-amber-500 to-indigo-600 hover:from-amber-600 hover:to-indigo-700 text-white font-semibold py-2 px-4 rounded-xl text-xs shadow transition flex items-center gap-1.5 disabled:opacity-60 cursor-pointer"
                >
                  <Sparkles className={`w-4 h-4 ${isGeneratingSOP ? 'animate-spin' : ''}`} />
                  <span>{isGeneratingSOP ? 'Generating SOP with AI...' : 'Generate Custom SOP with AI'}</span>
                </button>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">
                  Draft & Refine SOP for {activePosition.university} ({activePosition.professor.name})
                </label>
                <textarea
                  rows={12}
                  value={sopDraft || activePosition.customSOPDraft || ''}
                  onChange={(e) => {
                    setSopDraft(e.target.value);
                    onUpdatePosition({ ...activePosition, customSOPDraft: e.target.value });
                  }}
                  placeholder="Click 'Generate Custom SOP with AI' above or paste your existing Motivation Letter draft..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs font-mono text-slate-200 focus:outline-none focus:border-indigo-500 leading-relaxed"
                />
              </div>

              <div className="flex justify-between pt-3">
                <button
                  onClick={() => setCurrentStep(1)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold py-2.5 px-5 rounded-xl text-xs transition border border-slate-700 flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Step 1</span>
                </button>
                <button
                  onClick={() => setCurrentStep(3)}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2.5 px-6 rounded-xl text-xs transition shadow flex items-center gap-2"
                >
                  <span>Proceed to Step 3: Recommendations</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: RECOMMENDATION LETTERS */}
          {currentStep === 3 && (
            <div className="space-y-5">
              <div className="flex items-center space-x-3 pb-3 border-b border-slate-800">
                <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white">
                    Step 3: Recommendation Letters & Referees ({activePosition.requirements.lettersOfRecommendationCount || 2} Required)
                  </h2>
                  <p className="text-xs text-slate-400">
                    Do you have recommendation letters ready or requested from your professors?
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rec1Ready}
                      onChange={(e) => setRec1Ready(e.target.checked)}
                      className="w-5 h-5 rounded bg-slate-800 border-slate-700 text-indigo-500 focus:ring-indigo-500"
                    />
                    <div>
                      <div className="text-xs font-bold text-white">Referee 1: Primary Academic Advisor</div>
                      <div className="text-[11px] text-slate-400">Letter of recommendation confirmed or requested</div>
                    </div>
                  </label>
                  <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full border ${rec1Ready ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : 'bg-amber-500/20 text-amber-300 border-amber-500/30'}`}>
                    {rec1Ready ? 'Ready' : 'Pending Request'}
                  </span>
                </div>

                <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rec2Ready}
                      onChange={(e) => setRec2Ready(e.target.checked)}
                      className="w-5 h-5 rounded bg-slate-800 border-slate-700 text-indigo-500 focus:ring-indigo-500"
                    />
                    <div>
                      <div className="text-xs font-bold text-white">Referee 2: Secondary Thesis / Research Supervisor</div>
                      <div className="text-[11px] text-slate-400">Letter of recommendation confirmed or requested</div>
                    </div>
                  </label>
                  <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full border ${rec2Ready ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : 'bg-amber-500/20 text-amber-300 border-amber-500/30'}`}>
                    {rec2Ready ? 'Ready' : 'Pending Request'}
                  </span>
                </div>
              </div>

              <div className="flex justify-between pt-3">
                <button
                  onClick={() => setCurrentStep(2)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold py-2.5 px-5 rounded-xl text-xs transition border border-slate-700 flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Step 2</span>
                </button>
                <button
                  onClick={() => setCurrentStep(4)}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2.5 px-6 rounded-xl text-xs transition shadow flex items-center gap-2"
                >
                  <span>Proceed to Step 4: Lab & University Review</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: UNIVERSITY & RESEARCHERS' WEBSITE REVIEW */}
          {currentStep === 4 && (
            <div className="space-y-5">
              <div className="flex items-center space-x-3 pb-3 border-b border-slate-800">
                <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white">
                    Step 4: University Portal & Researchers' Lab Website Thorough Review
                  </h2>
                  <p className="text-xs text-slate-400">
                    Did you go through the university requirements, research lab page, and professor's recent publications?
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={hasReviewedProfPapers}
                      onChange={(e) => setHasReviewedProfPapers(e.target.checked)}
                      className="w-5 h-5 rounded bg-slate-800 border-slate-700 text-indigo-500 focus:ring-indigo-500"
                    />
                    <span className="text-xs font-bold text-white">
                      Verified Prof. {activePosition.professor.name}'s key publications ({activePosition.professor.recentPublications[0]?.title || 'Recent Paper'})
                    </span>
                  </label>
                  {activePosition.professor.labWebsite && (
                    <a
                      href={activePosition.professor.labWebsite}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-400 hover:underline text-[11px] flex items-center gap-1 pl-8"
                    >
                      <span>Visit Official Lab Website ({activePosition.professor.labName})</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>

                <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={hasVerifiedDeadlines}
                      onChange={(e) => setHasVerifiedDeadlines(e.target.checked)}
                      className="w-5 h-5 rounded bg-slate-800 border-slate-700 text-indigo-500 focus:ring-indigo-500"
                    />
                    <span className="text-xs font-bold text-white">
                      Verified Application Deadline ({activePosition.procedure.deadline}) & Language Score Minimum ({activePosition.requirements.languageRequirements || 'IELTS 7.0 / TOEFL 100'})
                    </span>
                  </label>
                </div>
              </div>

              <div className="flex justify-between pt-3">
                <button
                  onClick={() => setCurrentStep(3)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold py-2.5 px-5 rounded-xl text-xs transition border border-slate-700 flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Step 3</span>
                </button>
                <button
                  onClick={() => setCurrentStep(5)}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2.5 px-6 rounded-xl text-xs transition shadow flex items-center gap-2"
                >
                  <span>Proceed to Final Step 5: Package & Submit</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 5: FINAL APPLICATION PACKAGE & SUBMISSION */}
          {currentStep === 5 && (
            <div className="space-y-5">
              <div className="flex items-center space-x-3 pb-3 border-b border-slate-800">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white">
                    Step 5: Final Application Package Assembled & Ready for Submission
                  </h2>
                  <p className="text-xs text-slate-400">
                    Here is your complete application package. Download materials or submit directly via email / portal.
                  </p>
                </div>
              </div>

              {/* Package Summary Box */}
              <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-4 text-xs">
                <h3 className="font-bold text-white flex items-center gap-2">
                  <Layers className="w-4 h-4 text-indigo-400" />
                  Package Overview for {activePosition.university}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3 bg-slate-900 border border-slate-800 rounded-lg">
                    <div className="font-semibold text-slate-400 text-[10px]">DOCUMENT 1: TRANSCRIPTS</div>
                    <div className="font-bold text-white">{mergedPdfName}</div>
                    <div className="text-emerald-400 text-[10px] mt-1">✓ Single PDF Merged</div>
                  </div>

                  <div className="p-3 bg-slate-900 border border-slate-800 rounded-lg">
                    <div className="font-semibold text-slate-400 text-[10px]">DOCUMENT 2: SOP / MOTIVATION</div>
                    <div className="font-bold text-white">Custom SOP Draft ({activePosition.customSOPDraft ? 'AI Generated' : 'Ready'})</div>
                    <div className="text-emerald-400 text-[10px] mt-1">✓ Tailored for {activePosition.professor.name}</div>
                  </div>

                  <div className="p-3 bg-slate-900 border border-slate-800 rounded-lg">
                    <div className="font-semibold text-slate-400 text-[10px]">DOCUMENT 3: RECOMMENDATIONS</div>
                    <div className="font-bold text-white">{rec1Ready && rec2Ready ? '2 Letters Confirmed' : '1 Letter Ready'}</div>
                    <div className="text-emerald-400 text-[10px] mt-1">✓ Referees Tracked</div>
                  </div>

                  <div className="p-3 bg-slate-900 border border-slate-800 rounded-lg">
                    <div className="font-semibold text-slate-400 text-[10px]">TARGET SUBMISSION METHOD</div>
                    <div className="font-bold text-white">
                      {activePosition.procedure.contactEmail ? `Direct Email (${activePosition.procedure.contactEmail})` : 'Online Portal'}
                    </div>
                    <div className="text-indigo-400 text-[10px] mt-1">Deadline: {activePosition.procedure.deadline}</div>
                  </div>
                </div>

                {/* Submission Actions */}
                <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                  <button
                    onClick={handleCopyOutreachEmail}
                    className="bg-slate-800 hover:bg-slate-700 text-white font-semibold py-2.5 px-4 rounded-xl text-xs transition border border-slate-700 flex items-center gap-1.5"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-slate-400" />}
                    <span>{copiedEmail ? 'Copied Pre-filled Email Text' : 'Copy Outreach Email to Professor'}</span>
                  </button>

                  <div className="flex items-center space-x-2">
                    {activePosition.procedure.contactEmail && (
                      <a
                        href={`mailto:${activePosition.procedure.contactEmail}?subject=PhD Application - ${activePosition.title} - ${currentUser.candidateProfile.fullName}&body=Dear ${activePosition.professor.name},%0D%0A%0D%0APlease find attached my application package for the ${activePosition.title} position.`}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2.5 px-5 rounded-xl text-xs shadow transition flex items-center gap-1.5"
                      >
                        <Send className="w-4 h-4" />
                        <span>Submit Application via Email</span>
                      </a>
                    )}

                    <a
                      href={activePosition.procedure.portalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 px-5 rounded-xl text-xs shadow transition flex items-center gap-1.5"
                    >
                      <span>Submit via Online Portal</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex justify-start pt-2">
                <button
                  onClick={() => setCurrentStep(4)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold py-2.5 px-5 rounded-xl text-xs transition border border-slate-700 flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Step 4</span>
                </button>
              </div>
            </div>
          )}

        </div>

      </main>
    </div>
  );
};
