import React, { useState } from 'react';
import {
  Sparkles,
  Award,
  CheckCircle2,
  AlertCircle,
  FileText,
  Mail,
  ListTodo,
  Copy,
  Check,
  RefreshCw,
  Plus,
  Send,
  UserCheck
} from 'lucide-react';
import { PhDPosition, CandidateProfile } from '../types';

interface AIApplicationHelperProps {
  position: PhDPosition;
  candidateProfile: CandidateProfile | null;
  onUpdatePosition: (updated: PhDPosition) => void;
  onOpenCVModal: () => void;
}

export const AIApplicationHelper: React.FC<AIApplicationHelperProps> = ({
  position,
  candidateProfile,
  onUpdatePosition,
  onOpenCVModal,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'match' | 'sop' | 'email' | 'checklist'>('match');
  
  // Loading states
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [isGeneratingSOP, setIsGeneratingSOP] = useState(false);
  const [isGeneratingEmail, setIsGeneratingEmail] = useState(false);
  const [sopFocusText, setSopFocusText] = useState('');

  // Copy feedback
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // New checklist item input
  const [newChecklistLabel, setNewChecklistLabel] = useState('');

  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  // 1. Evaluate Candidacy Match
  const handleEvaluateCandidacy = async () => {
    if (!candidateProfile) {
      onOpenCVModal();
      return;
    }

    setIsEvaluating(true);
    try {
      const res = await fetch('/api/gemini/evaluate-candidacy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          candidateProfile,
          position,
        }),
      });
      const data = await res.json();
      if (data.success && data.evaluation) {
        onUpdatePosition({
          ...position,
          candidacyMatch: {
            ...data.evaluation,
            evaluatedAt: new Date().toISOString(),
          },
        });
      }
    } catch (err) {
      console.error('Failed to evaluate candidacy:', err);
    } finally {
      setIsEvaluating(false);
    }
  };

  // 2. Generate Statement of Purpose (SOP)
  const handleGenerateSOP = async () => {
    if (!candidateProfile) {
      onOpenCVModal();
      return;
    }

    setIsGeneratingSOP(true);
    try {
      const res = await fetch('/api/gemini/generate-sop', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          candidateProfile,
          position,
          customFocus: sopFocusText,
        }),
      });
      const data = await res.json();
      if (data.success && data.sopText) {
        onUpdatePosition({
          ...position,
          customSOPDraft: data.sopText,
        });
      }
    } catch (err) {
      console.error('Failed to generate SOP:', err);
    } finally {
      setIsGeneratingSOP(false);
    }
  };

  // 3. Generate Cold Outreach Email
  const handleGenerateOutreachEmail = async () => {
    if (!candidateProfile) {
      onOpenCVModal();
      return;
    }

    setIsGeneratingEmail(true);
    try {
      const res = await fetch('/api/gemini/generate-outreach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          candidateProfile,
          position,
        }),
      });
      const data = await res.json();
      if (data.success && data.emailBody) {
        const fullText = `Subject: ${data.subject}\n\n${data.emailBody}`;
        onUpdatePosition({
          ...position,
          customOutreachEmail: fullText,
        });
      }
    } catch (err) {
      console.error('Failed to generate outreach email:', err);
    } finally {
      setIsGeneratingEmail(false);
    }
  };

  // Checklist handlers
  const handleToggleChecklist = (itemId: string) => {
    const updatedItems = (position.checklistItems || []).map((item) =>
      item.id === itemId ? { ...item, completed: !item.completed } : item
    );
    onUpdatePosition({
      ...position,
      checklistItems: updatedItems,
    });
  };

  const handleAddChecklistItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChecklistLabel.trim()) return;
    const newItem = {
      id: `custom-${Date.now()}`,
      label: newChecklistLabel.trim(),
      completed: false,
    };
    onUpdatePosition({
      ...position,
      checklistItems: [...(position.checklistItems || []), newItem],
    });
    setNewChecklistLabel('');
  };

  const checklistItems = position.checklistItems || [];
  const completedChecklistCount = checklistItems.filter((i) => i.completed).length;
  const checklistProgressPercent =
    checklistItems.length > 0 ? Math.round((completedChecklistCount / checklistItems.length) * 100) : 0;

  return (
    <div className="space-y-4">
      
      {/* CANDIDATE PROFILE PROMPT BANNER */}
      {!candidateProfile && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-center justify-between text-xs">
          <div className="flex items-center space-x-2 text-amber-800">
            <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0" />
            <span>
              <strong>Upload/Paste your Academic CV first</strong> to enable AI Match evaluation, SOP generator, and Professor email drafter.
            </span>
          </div>
          <button
            onClick={onOpenCVModal}
            className="bg-amber-600 hover:bg-amber-700 text-white font-medium px-3 py-1 rounded-lg text-xs transition flex-shrink-0"
          >
            Setup CV Profile
          </button>
        </div>
      )}

      {/* MODULE NAVIGATION TABS */}
      <div className="flex border-b border-slate-200 gap-1 overflow-x-auto text-xs font-semibold">
        <button
          onClick={() => setActiveSubTab('match')}
          className={`flex items-center space-x-1.5 pb-2.5 px-3 border-b-2 transition ${
            activeSubTab === 'match'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>Candidacy Match</span>
        </button>

        <button
          onClick={() => setActiveSubTab('sop')}
          className={`flex items-center space-x-1.5 pb-2.5 px-3 border-b-2 transition ${
            activeSubTab === 'sop'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Tailored SOP</span>
        </button>

        <button
          onClick={() => setActiveSubTab('email')}
          className={`flex items-center space-x-1.5 pb-2.5 px-3 border-b-2 transition ${
            activeSubTab === 'email'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <Mail className="w-4 h-4" />
          <span>Cold Outreach Email</span>
        </button>

        <button
          onClick={() => setActiveSubTab('checklist')}
          className={`flex items-center space-x-1.5 pb-2.5 px-3 border-b-2 transition ${
            activeSubTab === 'checklist'
              ? 'border-indigo-600 text-indigo-600'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          <ListTodo className="w-4 h-4" />
          <span>Application Checklist ({completedChecklistCount}/{checklistItems.length})</span>
        </button>
      </div>

      {/* SUB-TAB 1: CANDIDACY MATCH EVALUATOR */}
      {activeSubTab === 'match' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-800 text-sm">Candidacy Match & Prerequisites Evaluator</h3>
              <p className="text-xs text-slate-500">
                AI evaluates your academic background against {position.university}'s requirements.
              </p>
            </div>
            <button
              onClick={handleEvaluateCandidacy}
              disabled={isEvaluating}
              className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center space-x-1.5 transition shadow-sm cursor-pointer disabled:opacity-50"
            >
              <Sparkles className={`w-3.5 h-3.5 ${isEvaluating ? 'animate-spin' : ''}`} />
              <span>{position.candidacyMatch ? 'Re-Evaluate Match' : 'Evaluate Candidacy'}</span>
            </button>
          </div>

          {position.candidacyMatch ? (
            <div className="space-y-4">
              
              {/* Score Gauge */}
              <div className="bg-slate-900 text-white rounded-xl p-4 flex items-center justify-between border border-slate-800 shadow-md">
                <div className="space-y-1">
                  <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">
                    Overall Match Score
                  </span>
                  <div className="flex items-baseline space-x-2">
                    <span className="text-3xl font-extrabold text-indigo-400">
                      {position.candidacyMatch.matchScore}%
                    </span>
                    <span className="text-xs text-slate-300">
                      {position.candidacyMatch.matchScore >= 80
                        ? '🔥 Excellent Fit'
                        : position.candidacyMatch.matchScore >= 65
                        ? '👍 Competitive Candidate'
                        : '⚠️ Moderate Prerequisites Gap'}
                    </span>
                  </div>
                </div>

                <div className="w-24 bg-slate-800 h-3 rounded-full overflow-hidden border border-slate-700">
                  <div
                    className={`h-full transition-all duration-500 ${
                      position.candidacyMatch.matchScore >= 80
                        ? 'bg-emerald-400'
                        : position.candidacyMatch.matchScore >= 60
                        ? 'bg-amber-400'
                        : 'bg-rose-400'
                    }`}
                    style={{ width: `${position.candidacyMatch.matchScore}%` }}
                  ></div>
                </div>
              </div>

              {/* Strengths & Gaps */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                {/* Strengths */}
                <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-3 space-y-2">
                  <div className="flex items-center space-x-1.5 text-emerald-800 font-bold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Key Strengths & Alignment</span>
                  </div>
                  <ul className="space-y-1.5 text-slate-700">
                    {position.candidacyMatch.strengths.map((s, idx) => (
                      <li key={idx} className="flex items-start space-x-1.5">
                        <span className="text-emerald-500 font-bold">•</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Gaps / Prerequisite Alerts */}
                <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-3 space-y-2">
                  <div className="flex items-center space-x-1.5 text-amber-800 font-bold">
                    <AlertCircle className="w-4 h-4 text-amber-600" />
                    <span>Areas to Highlight or Clarify</span>
                  </div>
                  <ul className="space-y-1.5 text-slate-700">
                    {position.candidacyMatch.gaps.map((g, idx) => (
                      <li key={idx} className="flex items-start space-x-1.5">
                        <span className="text-amber-500 font-bold">•</span>
                        <span>{g}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Recommendations */}
              <div className="bg-indigo-50/70 border border-indigo-200 rounded-xl p-3 text-xs space-y-2">
                <div className="font-bold text-indigo-900 flex items-center space-x-1.5">
                  <UserCheck className="w-4 h-4 text-indigo-600" />
                  <span>Action Plan Before Submitting Application</span>
                </div>
                <ul className="space-y-1 text-slate-700">
                  {position.candidacyMatch.recommendations.map((r, idx) => (
                    <li key={idx} className="flex items-start space-x-1.5">
                      <span className="text-indigo-500 font-bold">{idx + 1}.</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          ) : (
            <div className="bg-slate-50 border border-dashed border-slate-300 rounded-xl p-8 text-center space-y-2">
              <Award className="w-8 h-8 text-slate-400 mx-auto" />
              <p className="text-xs font-medium text-slate-600">No candidacy evaluation run yet</p>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Click "Evaluate Candidacy" to analyze your CV against {position.university}'s requirements and receive tailored feedback.
              </p>
            </div>
          )}
        </div>
      )}

      {/* SUB-TAB 2: TAILORED STATEMENT OF PURPOSE (SOP) */}
      {activeSubTab === 'sop' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-800 text-sm">Tailored Statement of Purpose (SOP)</h3>
              <p className="text-xs text-slate-500">
                Custom generated academic SOP tailored to {position.university} & Prof. {position.professor?.name}.
              </p>
            </div>

            <button
              onClick={handleGenerateSOP}
              disabled={isGeneratingSOP}
              className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center space-x-1.5 transition shadow-sm cursor-pointer disabled:opacity-50"
            >
              <Sparkles className={`w-3.5 h-3.5 ${isGeneratingSOP ? 'animate-spin' : ''}`} />
              <span>{position.customSOPDraft ? 'Re-Generate SOP' : 'Generate SOP Draft'}</span>
            </button>
          </div>

          {/* Optional Focus Input */}
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs space-y-1">
            <label className="font-semibold text-slate-700 block">
              Optional Custom Angle / Focus for SOP:
            </label>
            <input
              type="text"
              placeholder="e.g., Highlight my master's thesis in PyTorch or my interest in cryogenic circuits..."
              value={sopFocusText}
              onChange={(e) => setSopFocusText(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded px-2.5 py-1 text-slate-800 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          {position.customSOPDraft ? (
            <div className="space-y-2">
              <div className="flex items-center justify-between bg-slate-100 p-2 rounded-t-lg border border-b-0 border-slate-200">
                <span className="text-xs font-bold text-slate-700">SOP Text Draft</span>
                <button
                  onClick={() => handleCopy(position.customSOPDraft!, 'sop')}
                  className="flex items-center space-x-1 bg-white hover:bg-slate-50 border border-slate-300 px-2 py-1 rounded text-xs font-medium text-slate-700 shadow-xs transition"
                >
                  {copiedField === 'sop' ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-600" />
                      <span className="text-emerald-600 font-semibold">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3 text-slate-500" />
                      <span>Copy SOP</span>
                    </>
                  )}
                </button>
              </div>

              <textarea
                value={position.customSOPDraft}
                onChange={(e) =>
                  onUpdatePosition({ ...position, customSOPDraft: e.target.value })
                }
                rows={16}
                className="w-full bg-white border border-slate-200 rounded-b-lg p-3 text-xs text-slate-800 leading-relaxed font-mono focus:ring-1 focus:ring-indigo-500 focus:outline-none"
              />
            </div>
          ) : (
            <div className="bg-slate-50 border border-dashed border-slate-300 rounded-xl p-8 text-center space-y-2">
              <FileText className="w-8 h-8 text-slate-400 mx-auto" />
              <p className="text-xs font-medium text-slate-600">No Statement of Purpose generated yet</p>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Click "Generate SOP Draft" above to create an academic SOP connecting your CV to this program.
              </p>
            </div>
          )}
        </div>
      )}

      {/* SUB-TAB 3: COLD OUTREACH EMAIL */}
      {activeSubTab === 'email' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-800 text-sm">Professor Cold Outreach Email</h3>
              <p className="text-xs text-slate-500">
                Draft a high-response rate email to Prof. {position.professor?.name} ({position.professor?.email || 'email on lab page'}).
              </p>
            </div>

            <button
              onClick={handleGenerateOutreachEmail}
              disabled={isGeneratingEmail}
              className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center space-x-1.5 transition shadow-sm cursor-pointer disabled:opacity-50"
            >
              <Sparkles className={`w-3.5 h-3.5 ${isGeneratingEmail ? 'animate-spin' : ''}`} />
              <span>{position.customOutreachEmail ? 'Re-Draft Email' : 'Draft Cold Email'}</span>
            </button>
          </div>

          {position.customOutreachEmail ? (
            <div className="space-y-2">
              <div className="flex items-center justify-between bg-slate-100 p-2 rounded-t-lg border border-b-0 border-slate-200">
                <span className="text-xs font-bold text-slate-700">Email Draft</span>
                <button
                  onClick={() => handleCopy(position.customOutreachEmail!, 'email')}
                  className="flex items-center space-x-1 bg-white hover:bg-slate-50 border border-slate-300 px-2 py-1 rounded text-xs font-medium text-slate-700 shadow-xs transition"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-600" />
                      <span className="text-emerald-600 font-semibold">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3 text-slate-500" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              <textarea
                value={position.customOutreachEmail}
                onChange={(e) =>
                  onUpdatePosition({ ...position, customOutreachEmail: e.target.value })
                }
                rows={12}
                className="w-full bg-white border border-slate-200 rounded-b-lg p-3 text-xs text-slate-800 leading-relaxed font-mono focus:ring-1 focus:ring-indigo-500 focus:outline-none"
              />

              {position.professor?.email && (
                <div className="pt-2 flex justify-end">
                  <a
                    href={`mailto:${position.professor.email}?subject=${encodeURIComponent(
                      'Prospective PhD Application Inquiry'
                    )}`}
                    className="inline-flex items-center space-x-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow transition"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Open Email Client to Send ({position.professor.email})</span>
                  </a>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-slate-50 border border-dashed border-slate-300 rounded-xl p-8 text-center space-y-2">
              <Mail className="w-8 h-8 text-slate-400 mx-auto" />
              <p className="text-xs font-medium text-slate-600">No outreach email drafted yet</p>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Click "Draft Cold Email" to generate a personalized email referencing Prof. {position.professor?.name}'s lab publications.
              </p>
            </div>
          )}
        </div>
      )}

      {/* SUB-TAB 4: APPLICATION CHECKLIST */}
      {activeSubTab === 'checklist' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-800 text-sm">Application Milestone Checklist</h3>
              <p className="text-xs text-slate-500">
                Track your step-by-step progress for applying to {position.university}.
              </p>
            </div>

            <span className="text-xs font-extrabold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-200">
              {checklistProgressPercent}% Complete
            </span>
          </div>

          {/* Progress bar */}
          <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
            <div
              className="bg-indigo-600 h-full transition-all duration-300"
              style={{ width: `${checklistProgressPercent}%` }}
            ></div>
          </div>

          {/* Item List */}
          <div className="space-y-1.5 pt-2">
            {checklistItems.map((item) => (
              <div
                key={item.id}
                onClick={() => handleToggleChecklist(item.id)}
                className={`p-2.5 rounded-lg border flex items-center justify-between cursor-pointer transition text-xs ${
                  item.completed
                    ? 'bg-emerald-50/60 border-emerald-200 text-slate-500 line-through'
                    : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800 font-medium'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={item.completed}
                    onChange={() => handleToggleChecklist(item.id)}
                    className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4"
                  />
                  <span>{item.label}</span>
                </div>
                {item.completed && <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />}
              </div>
            ))}
          </div>

          {/* Add Item Form */}
          <form onSubmit={handleAddChecklistItem} className="flex gap-2 pt-2">
            <input
              type="text"
              placeholder="Add custom milestone (e.g., Request transcript from registrar)..."
              value={newChecklistLabel}
              onChange={(e) => setNewChecklistLabel(e.target.value)}
              className="flex-1 bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-800 focus:ring-1 focus:ring-indigo-500 focus:outline-none"
            />
            <button
              type="submit"
              className="bg-slate-800 hover:bg-slate-700 text-white px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          </form>
        </div>
      )}

    </div>
  );
};
