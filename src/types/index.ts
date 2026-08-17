export type Role = 'STUDENT' | 'COMPANY' | 'OFFICER' | 'ADMIN';

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
  department?: string;
  rollNumber?: string;
  companyName?: string;
}

export interface StudentProfile {
  id: string;
  userId: string;
  rollNumber: string;
  name: string;
  department: string;
  cgpa: number;
  activeBacklogs: number;
  graduationYear: number;
  skills: string[];
  resumeUrl: string;
  resumeText: string;
}

export interface EligibilityDetails {
  meetsCgpa: boolean;
  meetsBacklogs: boolean;
  meetsDept: boolean;
  minCgpaReq: number;
  maxBacklogReq: number;
}

export interface PlacementDrive {
  id: string;
  companyId: string;
  companyName: string;
  logo: string;
  jobTitle: string;
  jobDescription: string;
  ctcLpa: number;
  location: string;
  minCgpa: number;
  maxBacklogs: number;
  allowedDepartments: string[];
  deadline: string;
  status: 'DRAFT' | 'PENDING_APPROVAL' | 'ACTIVE' | 'COMPLETED' | 'CANCELLED';
  appliedCount: number;
  isEligible?: boolean;
  eligibilityDetails?: EligibilityDetails;
  hasApplied?: boolean;
  applicationStatus?: string | null;
}

export interface InterviewRound {
  id: string;
  roundNumber: number;
  type: string;
  time: string;
  venue: string;
  status: 'SCHEDULED' | 'PASSED' | 'FAILED' | 'CANCELLED';
  feedback?: string;
}

export type ApplicationStatus = 'APPLIED' | 'SHORTLISTED' | 'INTERVIEWING' | 'SELECTED' | 'REJECTED';

export interface Application {
  id: string;
  driveId: string;
  studentId: string;
  studentName: string;
  studentRoll: string;
  department: string;
  studentCgpa: number;
  studentBacklogs: number;
  companyName: string;
  jobTitle: string;
  ctcLpa: number;
  status: ApplicationStatus;
  aiMatchScore: number;
  aiFeedback: string;
  appliedAt: string;
  rounds: InterviewRound[];
}

export interface AiAnalysisResult {
  matchScore: number;
  verdict: 'STRONG_MATCH' | 'MODERATE_MATCH' | 'WEAK_MATCH';
  keyHighlights: string[];
  matchedSkills: string[];
  missingKeywords: string[];
  recommendations: string[];
}

export interface BackendCodeFile {
  name: string;
  path: string;
  category: string;
  content: string;
}
