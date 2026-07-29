import React, { useState } from 'react';
import { X, Sparkles, Link as LinkIcon, FileText, CheckCircle2 } from 'lucide-react';
import { PhDPosition, DiscoveryGenre, FundingStatus } from '../types';

interface AddPositionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddPosition: (newPos: PhDPosition) => void;
}

export const AddPositionModal: React.FC<AddPositionModalProps> = ({
  isOpen,
  onClose,
  onAddPosition,
}) => {
  const [activeTab, setActiveTab] = useState<'url' | 'manual'>('url');
  
  // URL / Text Extraction state
  const [urlOrText, setUrlOrText] = useState('');
  const [isExtracting, setIsExtracting] = useState(false);
  const [extractError, setExtractError] = useState('');

  // Manual Form State
  const [title, setTitle] = useState('');
  const [university, setUniversity] = useState('');
  const [department, setDepartment] = useState('');
  const [country, setCountry] = useState('Switzerland');
  const [city, setCity] = useState('');
  const [subjectField, setSubjectField] = useState('Computer Science & AI');
  const [fundingStatus, setFundingStatus] = useState<FundingStatus>('fully_funded');
  const [fundingDetails, setFundingDetails] = useState('');
  const [duration, setDuration] = useState('4 Years');
  const [profName, setProfName] = useState('');
  const [profEmail, setProfEmail] = useState('');
  const [labName, setLabName] = useState('');
  const [deadline, setDeadline] = useState('');
  const [portalUrl, setPortalUrl] = useState('');
  const [description, setDescription] = useState('');

  if (!isOpen) return null;

  // Handle URL / Text Extraction via Gemini API
  const handleExtract = async () => {
    if (!urlOrText.trim()) return;
    setIsExtracting(true);
    setExtractError('');

    try {
      const res = await fetch('/api/gemini/extract-phd-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ urlOrText }),
      });
      const data = await res.json();

      if (data.success && data.data) {
        const d = data.data;
        const newPos: PhDPosition = {
          id: `phd-extracted-${Date.now()}`,
          title: d.title || 'PhD Position',
          university: d.university || 'University',
          department: d.department || '',
          country: d.country || 'Switzerland',
          city: d.city || '',
          subjectField: d.subjectField || 'Computer Science & AI',
          subField: d.subField || '',
          fundingStatus: d.fundingStatus || 'fully_funded',
          fundingDetails: d.fundingDetails || '',
          duration: d.duration || '4 Years',
          genre: 'user_tracked',
          status: 'shortlisted',
          isShortlisted: true,
          addedAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          description: d.description || '',
          keyResponsibilities: d.keyResponsibilities || [],
          professor: {
            name: d.professor?.name || '',
            email: d.professor?.email || '',
            department: d.professor?.department || d.department || '',
            labName: d.professor?.labName || '',
            labAddress: d.professor?.labAddress || '',
            labWebsite: d.professor?.labWebsite || '',
            researchInterests: d.professor?.researchInterests || [],
            recentPublications: d.professor?.recentPublications || [],
          },
          requirements: d.requirements || {
            minDegree: 'MSc',
            lettersOfRecommendationCount: 2,
            documentsNeeded: ['CV', 'SOP', 'Transcripts'],
          },
          procedure: d.procedure || {
            portalUrl: urlOrText.startsWith('http') ? urlOrText : '',
            deadline: d.procedure?.deadline || 'Rolling',
            isRolling: false,
            steps: ['Submit online application'],
          },
          checklistItems: [
            { id: '1', label: 'Review extracted requirements & funding details', completed: true },
            { id: '2', label: 'Draft tailored SOP using AI Helper', completed: false },
            { id: '3', label: 'Send cold outreach email to Professor', completed: false },
          ],
        };

        onAddPosition(newPos);
        setUrlOrText('');
        onClose();
      } else {
        setExtractError(data.error || 'Could not parse webpage content.');
      }
    } catch (err: any) {
      setExtractError(err.message || 'Error communicating with extraction server.');
    } finally {
      setIsExtracting(false);
    }
  };

  // Handle Manual Submission
  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !university.trim()) return;

    const newPos: PhDPosition = {
      id: `phd-manual-${Date.now()}`,
      title: title.trim(),
      university: university.trim(),
      department: department.trim(),
      country: country.trim(),
      city: city.trim(),
      subjectField,
      fundingStatus,
      fundingDetails: fundingDetails.trim(),
      duration,
      genre: 'user_tracked',
      status: 'shortlisted',
      isShortlisted: true,
      addedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      description: description.trim() || 'Custom user added PhD opportunity.',
      professor: {
        name: profName.trim() || 'Principal Investigator',
        email: profEmail.trim(),
        department: department.trim(),
        labName: labName.trim() || `${university} Lab`,
        labAddress: city ? `${city}, ${country}` : country,
        researchInterests: [subjectField],
        recentPublications: [],
      },
      requirements: {
        minDegree: 'MSc',
        lettersOfRecommendationCount: 2,
        documentsNeeded: ['CV', 'Statement of Purpose', 'Transcripts'],
      },
      procedure: {
        portalUrl: portalUrl.trim(),
        deadline: deadline.trim() || 'Rolling',
        isRolling: !deadline.trim(),
        steps: ['Apply via university online portal'],
      },
      checklistItems: [
        { id: 'm1', label: 'Prepare application documents', completed: false },
        { id: 'm2', label: 'Draft tailored Statement of Purpose', completed: false },
      ],
    };

    onAddPosition(newPos);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-sm">Add PhD Position to Tracker</h2>
              <p className="text-[11px] text-slate-400">Extract from URL / text or enter manually</p>
            </div>
          </div>

          <button onClick={onClose} className="text-slate-400 hover:text-white p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switcher */}
        <div className="flex border-b border-slate-200 bg-slate-50 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('url')}
            className={`flex-1 py-3 border-b-2 text-center transition flex items-center justify-center space-x-1.5 ${
              activeTab === 'url'
                ? 'border-indigo-600 text-indigo-600 bg-white'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Auto-Extract via URL / Web Text</span>
          </button>

          <button
            onClick={() => setActiveTab('manual')}
            className={`flex-1 py-3 border-b-2 text-center transition flex items-center justify-center space-x-1.5 ${
              activeTab === 'manual'
                ? 'border-indigo-600 text-indigo-600 bg-white'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Manual Entry Form</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-5 overflow-y-auto flex-1 text-xs space-y-4">
          
          {activeTab === 'url' ? (
            <div className="space-y-3">
              <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-3 text-indigo-900">
                <p className="font-semibold text-xs mb-1">🤖 AI-Powered Web Extractor</p>
                <p className="text-[11px] text-indigo-700 leading-relaxed">
                  Paste the URL of any university PhD listing, lab opening, or paste the raw vacancy text description below. Gemini AI will automatically extract the subject, professor, deadline, funding details, and requirements.
                </p>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Paste Webpage Link or Raw Text:
                </label>
                <textarea
                  value={urlOrText}
                  onChange={(e) => setUrlOrText(e.target.value)}
                  placeholder="https://jobs.ethz.ch/site/index or paste job text description..."
                  rows={6}
                  className="w-full border border-slate-200 rounded-lg p-3 text-slate-800 text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              {extractError && (
                <div className="text-rose-600 font-medium text-xs bg-rose-50 p-2.5 rounded-lg border border-rose-200">
                  {extractError}
                </div>
              )}

              <button
                onClick={handleExtract}
                disabled={isExtracting || !urlOrText.trim()}
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2.5 rounded-xl transition shadow-md flex items-center justify-center space-x-2 disabled:opacity-50 cursor-pointer"
              >
                <Sparkles className={`w-4 h-4 ${isExtracting ? 'animate-spin' : ''}`} />
                <span>{isExtracting ? 'Analyzing and Extracting PhD Data...' : 'Extract & Save to Dashboard'}</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleManualSubmit} className="space-y-3">
              
              <div>
                <label className="font-bold text-slate-700 block mb-1">PhD Position Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. PhD Position in Foundation Models & Safety"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg p-2 text-slate-800 focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">University *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. ETH Zurich"
                    value={university}
                    onChange={(e) => setUniversity(e.target.value)}
                    className="w-full border border-slate-200 rounded-lg p-2 text-slate-800 focus:ring-1 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Department</label>
                  <input
                    type="text"
                    placeholder="e.g. Department of Computer Science"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full border border-slate-200 rounded-lg p-2 text-slate-800 focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Country</label>
                  <input
                    type="text"
                    placeholder="e.g. Switzerland"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full border border-slate-200 rounded-lg p-2 text-slate-800 focus:ring-1 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">City</label>
                  <input
                    type="text"
                    placeholder="e.g. Zurich"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full border border-slate-200 rounded-lg p-2 text-slate-800 focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Subject Field</label>
                  <select
                    value={subjectField}
                    onChange={(e) => setSubjectField(e.target.value)}
                    className="w-full border border-slate-200 rounded-lg p-2 text-slate-800 focus:ring-1 focus:ring-indigo-500"
                  >
                    <option value="Computer Science & AI">Computer Science & AI</option>
                    <option value="Biomedical & Health">Biomedical & Health</option>
                    <option value="Chemistry & Materials">Chemistry & Materials</option>
                    <option value="Physics & Quantum">Physics & Quantum</option>
                    <option value="Engineering">Engineering</option>
                    <option value="Environmental & Earth Science">Environmental & Earth Science</option>
                    <option value="Social Sciences & Humanities">Social Sciences & Humanities</option>
                    <option value="Mathematics & Statistics">Mathematics & Statistics</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Funding Status</label>
                  <select
                    value={fundingStatus}
                    onChange={(e) => setFundingStatus(e.target.value as FundingStatus)}
                    className="w-full border border-slate-200 rounded-lg p-2 text-slate-800 focus:ring-1 focus:ring-indigo-500"
                  >
                    <option value="fully_funded">Fully Funded</option>
                    <option value="stipend_tuition">Stipend + Tuition Waiver</option>
                    <option value="fellowship_required">Fellowship Required</option>
                    <option value="partially_funded">Partially Funded</option>
                    <option value="self_funded">Self Funded</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Professor Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Prof. Martin Vechev"
                    value={profName}
                    onChange={(e) => setProfName(e.target.value)}
                    className="w-full border border-slate-200 rounded-lg p-2 text-slate-800 focus:ring-1 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Professor Email</label>
                  <input
                    type="email"
                    placeholder="e.g. martin@inf.ethz.ch"
                    value={profEmail}
                    onChange={(e) => setProfEmail(e.target.value)}
                    className="w-full border border-slate-200 rounded-lg p-2 text-slate-800 focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Application Deadline</label>
                  <input
                    type="text"
                    placeholder="e.g. 2026-11-30 or Rolling"
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    className="w-full border border-slate-200 rounded-lg p-2 text-slate-800 focus:ring-1 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Portal Link / URL</label>
                  <input
                    type="url"
                    placeholder="https://..."
                    value={portalUrl}
                    onChange={(e) => setPortalUrl(e.target.value)}
                    className="w-full border border-slate-200 rounded-lg p-2 text-slate-800 focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Description / Project Overview</label>
                <textarea
                  rows={3}
                  placeholder="Key research objectives and lab details..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg p-2 text-slate-800 focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2.5 rounded-xl transition shadow-md cursor-pointer"
              >
                Save Position to Dashboard
              </button>

            </form>
          )}

        </div>

      </div>
    </div>
  );
};
