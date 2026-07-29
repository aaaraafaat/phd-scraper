export type ApplicationStatus =
  | 'discovered'
  | 'shortlisted'
  | 'preparing'
  | 'contacted_professor'
  | 'submitted'
  | 'interviewing'
  | 'offer'
  | 'rejected'
  | 'archived';

export type FundingStatus =
  | 'fully_funded'
  | 'stipend_tuition'
  | 'fellowship_required'
  | 'partially_funded'
  | 'self_funded';

export type DiscoveryGenre = 'user_tracked' | 'aggregators' | 'web_search' | 'watchlist';

export interface Publication {
  id: string;
  title: string;
  year: number;
  journalOrConference: string;
  citations?: number;
  doiOrUrl?: string;
  summary: string;
  keyTakeaway: string;
}

export interface ProfessorInfo {
  name: string;
  title?: string;
  email: string;
  department: string;
  labName: string;
  labAddress: string;
  googleScholarUrl?: string;
  labWebsite?: string;
  researchInterests: string[];
  recentPublications: Publication[];
}

export interface ApplicationRequirements {
  minDegree: 'BSc' | 'MSc' | 'Either';
  gpaRequirement?: string;
  languageRequirements?: string; // e.g. "IELTS 7.0 / TOEFL 100"
  greRequirement?: string; // e.g. "Optional" or "Required V155+ Q165+"
  lettersOfRecommendationCount: number;
  documentsNeeded: string[]; // e.g. ["CV", "SOP", "Transcripts", "Research Proposal", "Writing Sample"]
  otherCriteria?: string[];
}

export interface ApplicationProcedure {
  portalUrl: string;
  deadline: string; // ISO date or text e.g. "2026-11-15"
  isRolling: boolean;
  applicationFee?: string;
  steps: string[];
  contactEmail?: string;
  notes?: string;
}

export interface PhDPosition {
  id: string;
  title: string;
  university: string;
  department: string;
  country: string;
  city: string;
  subjectField: string;
  subField?: string;
  fundingStatus: FundingStatus;
  fundingDetails?: string;
  duration: string; // e.g. "4 Years", "3-4 Years"
  genre: DiscoveryGenre;
  status: ApplicationStatus;
  isShortlisted: boolean;
  addedAt: string;
  updatedAt: string;
  
  description: string;
  keyResponsibilities?: string[];
  
  professor: ProfessorInfo;
  requirements: ApplicationRequirements;
  procedure: ApplicationProcedure;

  // Custom User Data
  userNotes?: string;
  checklistItems?: { id: string; label: string; completed: boolean }[];
  customSOPDraft?: string;
  customOutreachEmail?: string;
  candidacyMatch?: {
    matchScore: number; // 0 - 100
    strengths: string[];
    gaps: string[];
    recommendations: string[];
    evaluatedAt: string;
  };
}

export interface CandidateProfile {
  fullName: string;
  email: string;
  phone?: string;
  currentInstitution?: string;
  currentDegree?: string;
  gpa?: string;
  major?: string;
  researchInterests: string[];
  skills: string[];
  publicationsSummary?: string;
  fullCvText: string;
  ieltsToeflScore?: string;
  greScore?: string;
}

export interface StoredSOP {
  id: string;
  positionId: string;
  positionTitle: string;
  university: string;
  sopText: string;
  updatedAt: string;
}

export interface StoredRecommendationLetter {
  id: string;
  recommenderName: string;
  title: string;
  institution: string;
  email: string;
  status: 'requested' | 'received' | 'pending';
  sentDate?: string;
  notes?: string;
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  universityId?: string;
  isVerified: boolean;
  authMethod: 'google' | 'university' | 'guest';
  avatarUrl?: string;
  candidateProfile: CandidateProfile;
  storedSOPs: StoredSOP[];
  recommendations: StoredRecommendationLetter[];
}

export interface TrackedLabSite {
  id: string;
  url: string;
  labName: string;
  university: string;
  country: string;
  lastChecked: string;
  checkFrequency: 'daily' | 'weekly';
  status: 'active' | 'checking' | 'updated_today';
  foundOffersCount: number;
}

export interface AggregatorSource {
  id: string;
  name: string;
  url: string;
  description: string;
  isCustom: boolean;
  active: boolean;
  category: string;
}

export interface UniversityRecord {
  id: string;
  name: string;
  country: string;
  city: string;
  worldRank: number;
  avgStipend: string;
  topFields: string[];
  portalUrl: string;
  lastUpdated: string;
  acceptanceRate?: string;
}

export interface AdminSupportTicket {
  id: string;
  userEmail: string;
  subject: string;
  category: 'bug' | 'feature' | 'university_addition' | 'general';
  message: string;
  createdAt: string;
  status: 'open' | 'resolved';
}

export interface SearchFilters {
  keyword: string;
  country: string;
  subjectField: string;
  fundingStatus: string;
  applicationStatus: string;
  onlyShortlisted: boolean;
}
