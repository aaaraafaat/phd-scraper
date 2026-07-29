import React, { useState } from 'react';
import { UserAccount, CandidateProfile, StoredSOP, StoredRecommendationLetter } from '../types';
import { X, LogIn, User, Mail, Shield, CheckCircle2, FileText, Send, Sparkles, Building2, Upload } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserAccount;
  onUpdateUser: (updatedUser: UserAccount) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onUpdateUser
}) => {
  const [activeTab, setActiveTab] = useState<'login' | 'profile' | 'sops' | 'recommendations'>('profile');
  const [loginMethod, setLoginMethod] = useState<'google' | 'university'>('google');
  
  // Login form state
  const [googleEmail, setGoogleEmail] = useState('user@gmail.com');
  const [universityEmail, setUniversityEmail] = useState('student@ethz.ch');
  const [universityId, setUniversityId] = useState('UNI-89421');

  // Candidate profile form state
  const [profile, setProfile] = useState<CandidateProfile>(currentUser.candidateProfile);

  // Recommendation request state
  const [recommenderName, setRecommenderName] = useState('');
  const [recommenderTitle, setRecommenderTitle] = useState('');
  const [recommenderInst, setRecommenderInst] = useState('');
  const [recommenderEmail, setRecommenderEmail] = useState('');

  if (!isOpen) return null;

  const handleSimulateGoogleLogin = () => {
    const updated: UserAccount = {
      ...currentUser,
      id: `user-google-${Date.now()}`,
      name: googleEmail.split('@')[0].replace('.', ' ').toUpperCase(),
      email: googleEmail,
      authMethod: 'google',
      isVerified: true,
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
    };
    onUpdateUser(updated);
    alert(`Successfully signed in with Google as ${googleEmail}! Your CV, SOPs, and Watchlist are synchronized.`);
    onClose();
  };

  const handleSimulateUniversityLogin = () => {
    if (!universityEmail.includes('@') || !universityId) {
      alert('Please enter a valid university email and University Student/Staff ID.');
      return;
    }
    const updated: UserAccount = {
      ...currentUser,
      id: `user-uni-${Date.now()}`,
      name: universityEmail.split('@')[0].toUpperCase(),
      email: universityEmail,
      universityId: universityId,
      authMethod: 'university',
      isVerified: true
    };
    onUpdateUser(updated);
    alert(`University ID verified for ${universityEmail}. Confirmation token dispatched.`);
    onClose();
  };

  const handleSaveProfile = () => {
    const updated: UserAccount = {
      ...currentUser,
      candidateProfile: profile
    };
    onUpdateUser(updated);
    alert('Candidate profile & CV updated successfully!');
  };

  const handleAddRecommendation = () => {
    if (!recommenderName || !recommenderEmail) return;
    const newRec: StoredRecommendationLetter = {
      id: `rec-${Date.now()}`,
      recommenderName,
      title: recommenderTitle || 'Professor',
      institution: recommenderInst || 'University',
      email: recommenderEmail,
      status: 'requested',
      sentDate: new Date().toISOString().split('T')[0]
    };
    const updated: UserAccount = {
      ...currentUser,
      recommendations: [...currentUser.recommendations, newRec]
    };
    onUpdateUser(updated);
    setRecommenderName('');
    setRecommenderTitle('');
    setRecommenderInst('');
    setRecommenderEmail('');
    alert(`Recommendation letter request registered for Prof. ${recommenderName}`);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                User Account & CV Management
                {currentUser.isVerified && (
                  <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-emerald-500/30 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    Verified
                  </span>
                )}
              </h2>
              <p className="text-xs text-slate-400">
                {currentUser.email ? currentUser.email : 'Signed in as Guest User'}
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

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-800 bg-slate-950/50 px-4 text-xs font-semibold text-slate-400 overflow-x-auto">
          <button
            onClick={() => setActiveTab('profile')}
            className={`py-3 px-3 border-b-2 transition ${
              activeTab === 'profile' ? 'border-indigo-500 text-indigo-400' : 'border-transparent hover:text-slate-200'
            }`}
          >
            Candidate Profile & CV
          </button>
          <button
            onClick={() => setActiveTab('sops')}
            className={`py-3 px-3 border-b-2 transition ${
              activeTab === 'sops' ? 'border-indigo-500 text-indigo-400' : 'border-transparent hover:text-slate-200'
            }`}
          >
            Saved SOPs ({currentUser.storedSOPs?.length || 0})
          </button>
          <button
            onClick={() => setActiveTab('recommendations')}
            className={`py-3 px-3 border-b-2 transition ${
              activeTab === 'recommendations' ? 'border-indigo-500 text-indigo-400' : 'border-transparent hover:text-slate-200'
            }`}
          >
            Recommendation Requests ({currentUser.recommendations?.length || 0})
          </button>
          <button
            onClick={() => setActiveTab('login')}
            className={`py-3 px-3 border-b-2 transition ${
              activeTab === 'login' ? 'border-indigo-500 text-indigo-400' : 'border-transparent hover:text-slate-200'
            }`}
          >
            Authentication & Login
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-5 overflow-y-auto space-y-4 text-xs text-slate-300">
          
          {/* TAB 1: PROFILE & CV */}
          {activeTab === 'profile' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1 text-slate-400">Full Name</label>
                  <input
                    type="text"
                    value={profile.fullName}
                    onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-slate-400">Email Address</label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-slate-400">Current University / Employer</label>
                  <input
                    type="text"
                    value={profile.currentInstitution}
                    onChange={(e) => setProfile({ ...profile, currentInstitution: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-slate-400">Highest Degree Achieved</label>
                  <input
                    type="text"
                    value={profile.currentDegree}
                    onChange={(e) => setProfile({ ...profile, currentDegree: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-slate-400">GPA / Marks</label>
                  <input
                    type="text"
                    value={profile.gpa || ''}
                    onChange={(e) => setProfile({ ...profile, gpa: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-slate-400">IELTS / TOEFL Score</label>
                  <input
                    type="text"
                    value={profile.ieltsToeflScore || ''}
                    onChange={(e) => setProfile({ ...profile, ieltsToeflScore: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1 text-slate-400">Full Academic CV Text / Abstract</label>
                <textarea
                  rows={6}
                  value={profile.fullCvText}
                  onChange={(e) => setProfile({ ...profile, fullCvText: e.target.value })}
                  placeholder="Paste your CV summary, research experience, and publications..."
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-slate-200 focus:outline-none focus:border-indigo-500 font-mono text-[11px]"
                />
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={handleSaveProfile}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-2 px-5 rounded-lg transition shadow-md"
                >
                  Save Profile & CV Data
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: SAVED SOPS */}
          {activeTab === 'sops' && (
            <div className="space-y-3">
              {(!currentUser.storedSOPs || currentUser.storedSOPs.length === 0) ? (
                <div className="p-8 text-center text-slate-500">
                  <FileText className="w-10 h-10 mx-auto mb-2 text-slate-600 stroke-1" />
                  <p className="font-semibold text-slate-300">No Saved SOP Drafts Yet</p>
                  <p className="text-xs text-slate-500 mt-1">
                    When you generate Statements of Purpose for specific PhD programs, they will appear here.
                  </p>
                </div>
              ) : (
                currentUser.storedSOPs.map((sop) => (
                  <div key={sop.id} className="p-3 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white">{sop.positionTitle}</span>
                      <span className="text-[10px] text-slate-500">{sop.updatedAt}</span>
                    </div>
                    <div className="text-[11px] text-slate-400 font-semibold">{sop.university}</div>
                    <p className="text-[11px] text-slate-300 line-clamp-3 bg-slate-900 p-2 rounded border border-slate-800 font-mono">
                      {sop.sopText}
                    </p>
                  </div>
                ))
              )}
            </div>
          )}

          {/* TAB 3: RECOMMENDATION REQUESTS */}
          {activeTab === 'recommendations' && (
            <div className="space-y-4">
              <div className="bg-slate-950 border border-slate-800 p-3 rounded-xl space-y-3">
                <h3 className="font-bold text-slate-200 flex items-center gap-1.5">
                  <Send className="w-4 h-4 text-indigo-400" />
                  Request Recommendation Letter from Referee
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Referee Name (e.g., Prof. Alex Miller)"
                    value={recommenderName}
                    onChange={(e) => setRecommenderName(e.target.value)}
                    className="bg-slate-900 border border-slate-800 rounded p-2 text-white"
                  />
                  <input
                    type="email"
                    placeholder="Referee Email (e.g., a.miller@ethz.ch)"
                    value={recommenderEmail}
                    onChange={(e) => setRecommenderEmail(e.target.value)}
                    className="bg-slate-900 border border-slate-800 rounded p-2 text-white"
                  />
                  <input
                    type="text"
                    placeholder="Title (e.g., Head of Computer Science)"
                    value={recommenderTitle}
                    onChange={(e) => setRecommenderTitle(e.target.value)}
                    className="bg-slate-900 border border-slate-800 rounded p-2 text-white"
                  />
                  <input
                    type="text"
                    placeholder="Institution (e.g., ETH Zurich)"
                    value={recommenderInst}
                    onChange={(e) => setRecommenderInst(e.target.value)}
                    className="bg-slate-900 border border-slate-800 rounded p-2 text-white"
                  />
                </div>
                <button
                  onClick={handleAddRecommendation}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-1.5 px-4 rounded-lg text-xs"
                >
                  Register Recommendation Request
                </button>
              </div>

              {/* List */}
              <div className="space-y-2">
                {currentUser.recommendations?.map((rec) => (
                  <div key={rec.id} className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between">
                    <div>
                      <div className="font-bold text-white">{rec.recommenderName} ({rec.title})</div>
                      <div className="text-slate-400">{rec.institution} • {rec.email}</div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      {rec.status.toUpperCase()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: AUTHENTICATION */}
          {activeTab === 'login' && (
            <div className="space-y-4">
              <div className="flex gap-2 p-1 bg-slate-950 rounded-xl border border-slate-800">
                <button
                  onClick={() => setLoginMethod('google')}
                  className={`flex-1 py-2 rounded-lg font-semibold transition ${
                    loginMethod === 'google' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Sign in with Google
                </button>
                <button
                  onClick={() => setLoginMethod('university')}
                  className={`flex-1 py-2 rounded-lg font-semibold transition ${
                    loginMethod === 'university' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  University Email + Student ID
                </button>
              </div>

              {loginMethod === 'google' ? (
                <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-3">
                  <p className="text-slate-400">
                    Sign in with your Google Account to synchronize your PhD positions, SOPs, and Watchlists across all devices.
                  </p>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1">Google Email Address</label>
                    <input
                      type="email"
                      value={googleEmail}
                      onChange={(e) => setGoogleEmail(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-white"
                    />
                  </div>
                  <button
                    onClick={handleSimulateGoogleLogin}
                    className="w-full py-2.5 bg-white text-slate-900 font-bold rounded-lg hover:bg-slate-100 flex items-center justify-center gap-2 shadow-md"
                  >
                    <LogIn className="w-4 h-4 text-indigo-600" />
                    Sign in with Google
                  </button>
                </div>
              ) : (
                <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl space-y-3">
                  <p className="text-slate-400">
                    Use your official university ID and institutional email (`.edu`, `.ac.uk`, `.ch`) for verified academic applicant status.
                  </p>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1">Institutional Email</label>
                    <input
                      type="email"
                      value={universityEmail}
                      onChange={(e) => setUniversityEmail(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1">University Student / Staff ID Number</label>
                    <input
                      type="text"
                      value={universityId}
                      onChange={(e) => setUniversityId(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-white"
                    />
                  </div>
                  <button
                    onClick={handleSimulateUniversityLogin}
                    className="w-full py-2.5 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-500 flex items-center justify-center gap-2 shadow-md"
                  >
                    <Building2 className="w-4 h-4" />
                    Verify University Credentials & Log In
                  </button>
                </div>
              )}
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
