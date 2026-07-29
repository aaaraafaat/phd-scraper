import React, { useState, useEffect } from 'react';
import { X, FileText, CheckCircle2, User, GraduationCap, Sparkles } from 'lucide-react';
import { CandidateProfile } from '../types';

interface CVManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  candidateProfile: CandidateProfile | null;
  onSaveProfile: (profile: CandidateProfile) => void;
}

export const CVManagerModal: React.FC<CVManagerModalProps> = ({
  isOpen,
  onClose,
  candidateProfile,
  onSaveProfile,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [currentInstitution, setCurrentInstitution] = useState('');
  const [currentDegree, setCurrentDegree] = useState('MSc in Computer Science');
  const [major, setMajor] = useState('');
  const [gpa, setGpa] = useState('');
  const [researchInterestsText, setResearchInterestsText] = useState('');
  const [skillsText, setSkillsText] = useState('');
  const [ieltsToeflScore, setIeltsToeflScore] = useState('');
  const [greScore, setGreScore] = useState('');
  const [fullCvText, setFullCvText] = useState('');

  useEffect(() => {
    if (candidateProfile) {
      setFullName(candidateProfile.fullName || '');
      setEmail(candidateProfile.email || '');
      setPhone(candidateProfile.phone || '');
      setCurrentInstitution(candidateProfile.currentInstitution || '');
      setCurrentDegree(candidateProfile.currentDegree || 'MSc');
      setMajor(candidateProfile.major || '');
      setGpa(candidateProfile.gpa || '');
      setResearchInterestsText((candidateProfile.researchInterests || []).join(', '));
      setSkillsText((candidateProfile.skills || []).join(', '));
      setIeltsToeflScore(candidateProfile.ieltsToeflScore || '');
      setGreScore(candidateProfile.greScore || '');
      setFullCvText(candidateProfile.fullCvText || '');
    } else {
      // Default starter sample
      setFullName('Alex Rivera');
      setEmail('alex.rivera@academic.edu');
      setCurrentDegree('MSc in Computer Science');
      setCurrentInstitution('TU Delft / ETH Zurich');
      setMajor('Machine Learning & Signal Processing');
      setGpa('3.85 / 4.0 (Distinction)');
      setResearchInterestsText('Trustworthy AI, Deep Neural Networks, Verification, PyTorch, Math Logic');
      setSkillsText('PyTorch, C++, Python, Convex Optimization, Formal Methods, Git, LaTeX');
      setIeltsToeflScore('IELTS 8.0 overall');
      setGreScore('Not required / V162 Q168');
      setFullCvText(
        `ALEX RIVERA
Email: alex.rivera@academic.edu | Phone: +41 78 123 4567

EDUCATION
Master of Science in Computer Science | ETH Zurich / TU Delft | 2024–2026
- GPA: 3.85 / 4.0. Thesis: Robustness Certificates for Transformer Architectures.
- Key Coursework: Machine Learning Safety, Advanced Algorithms, Convex Optimization, Formal Verification.

Bachelor of Science in Electrical Engineering | National University | 2020–2024
- First Class Honours (Top 3% of class).

RESEARCH EXPERIENCE
Graduate Research Assistant | SRI Lab | 2025–Present
- Implemented PyTorch verification bounds using abstract interpretation and convex relaxations.
- Co-authored paper on adversarial robustness under review at ICLR 2026.

SKILLS & LANGUAGES
- Programming: Python, PyTorch, Rust, C++, MATLAB, LaTeX.
- Languages: English (Native / C2, IELTS 8.0), German (B1).`
      );
    }
  }, [candidateProfile, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const interests = researchInterestsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const skills = skillsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const newProfile: CandidateProfile = {
      fullName: fullName.trim() || 'Candidate',
      email: email.trim(),
      phone: phone.trim(),
      currentInstitution: currentInstitution.trim(),
      currentDegree: currentDegree.trim(),
      major: major.trim(),
      gpa: gpa.trim(),
      researchInterests: interests,
      skills,
      ieltsToeflScore: ieltsToeflScore.trim(),
      greScore: greScore.trim(),
      fullCvText: fullCvText.trim(),
    };

    onSaveProfile(newProfile);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-2xl overflow-hidden max-h-[92vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="bg-slate-900 text-white p-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
              <FileText className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-sm">My Academic Profile & CV Manager</h2>
              <p className="text-[11px] text-slate-400">Used by AI to customize SOPs, emails, & candidacy scores</p>
            </div>
          </div>

          <button onClick={onClose} className="text-slate-400 hover:text-white p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-5 overflow-y-auto flex-1 text-xs space-y-3">
          
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Full Name *</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Alex Rivera"
                className="w-full border border-slate-200 rounded-lg p-2 text-slate-800 focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Email Address *</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. alex@university.edu"
                className="w-full border border-slate-200 rounded-lg p-2 text-slate-800 focus:ring-1 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Current Institution</label>
              <input
                type="text"
                value={currentInstitution}
                onChange={(e) => setCurrentInstitution(e.target.value)}
                placeholder="e.g. ETH Zurich / TU Delft"
                className="w-full border border-slate-200 rounded-lg p-2 text-slate-800 focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">Current Degree & Major</label>
              <input
                type="text"
                value={currentDegree}
                onChange={(e) => setCurrentDegree(e.target.value)}
                placeholder="e.g. MSc in Computer Science"
                className="w-full border border-slate-200 rounded-lg p-2 text-slate-800 focus:ring-1 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="font-bold text-slate-700 block mb-1">GPA / Rank</label>
              <input
                type="text"
                value={gpa}
                onChange={(e) => setGpa(e.target.value)}
                placeholder="e.g. 3.85 / 4.0 or Distinction"
                className="w-full border border-slate-200 rounded-lg p-2 text-slate-800 focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">IELTS / TOEFL</label>
              <input
                type="text"
                value={ieltsToeflScore}
                onChange={(e) => setIeltsToeflScore(e.target.value)}
                placeholder="e.g. IELTS 8.0 / TOEFL 105"
                className="w-full border border-slate-200 rounded-lg p-2 text-slate-800 focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 block mb-1">GRE Score (Optional)</label>
              <input
                type="text"
                value={greScore}
                onChange={(e) => setGreScore(e.target.value)}
                placeholder="e.g. V160, Q168"
                className="w-full border border-slate-200 rounded-lg p-2 text-slate-800 focus:ring-1 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">
              Key Research Interests (comma-separated):
            </label>
            <input
              type="text"
              value={researchInterestsText}
              onChange={(e) => setResearchInterestsText(e.target.value)}
              placeholder="e.g. Machine Learning, Neural Networks, Cryogenic Circuits, Synthetic Biology..."
              className="w-full border border-slate-200 rounded-lg p-2 text-slate-800 focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">
              Technical Skills & Proficiencies (comma-separated):
            </label>
            <input
              type="text"
              value={skillsText}
              onChange={(e) => setSkillsText(e.target.value)}
              placeholder="e.g. PyTorch, Python, Cadence Virtuoso, Cell Culture, LaTeX, Convex Optimization..."
              className="w-full border border-slate-200 rounded-lg p-2 text-slate-800 focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">
              Full CV Text / Resume Text Content:
            </label>
            <p className="text-[11px] text-slate-500 mb-1">
              Paste your full resume text below (education, research projects, publications, awards). The AI uses this to craft tailored Statements of Purpose and cold outreach emails.
            </p>
            <textarea
              rows={8}
              value={fullCvText}
              onChange={(e) => setFullCvText(e.target.value)}
              placeholder="Paste CV text here..."
              className="w-full border border-slate-200 rounded-lg p-3 text-slate-800 font-mono text-[11px] leading-relaxed focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2.5 rounded-xl transition shadow-md cursor-pointer flex items-center justify-center space-x-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Save Academic Profile & CV</span>
          </button>

        </form>

      </div>
    </div>
  );
};
