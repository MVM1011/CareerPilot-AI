export interface ExecutiveSummary {
  overallMatchScore: number;
  summary: string;
  strengths: string[];
  growthAreas: string[];
  strategicPlan: string[];
}

export interface ATSFormattingIssue {
  issue: string;
  fix: string;
  severity: 'high' | 'medium' | 'low';
}

export interface ATSScoring {
  atsScore: number;
  formattingIssues: ATSFormattingIssue[];
  resumeOptimizationTips: string[];
}

export interface RelevanceScore {
  category: string;
  score: number;
}

export interface JobMatch {
  matchedSkills: string[];
  missingKeywords: string[];
  relevanceScoring: RelevanceScore[];
}

export interface Course {
  title: string;
  provider: string;
  link: string;
}

export interface RoadmapStep {
  topic: string;
  skillsAcquired: string[];
  estimatedWeeks: number;
  courses: Course[];
}

export interface LearningRoadmap {
  roadmapSteps: RoadmapStep[];
}

export interface InterviewQuestion {
  id: number;
  question: string;
  type: 'Behavioral' | 'Technical' | 'Situational';
  rationale: string;
  idealAnswerBulletPoints: string[];
}

export interface MockInterview {
  interviewQuestions: InterviewQuestion[];
}

export interface CoverLetter {
  coverLetter: string;
}

export interface FullAnalysisResponse {
  executiveSummary: ExecutiveSummary;
  atsScoring: ATSScoring;
  jobMatch: JobMatch;
  learningRoadmap: LearningRoadmap;
  mockInterview: MockInterview;
  coverLetter: CoverLetter;
}

export interface InterviewScoreRequest {
  question: string;
  idealAnswerBulletPoints: string[];
  userAnswer: string;
}

export interface InterviewScoreResponse {
  score: number; // out of 10
  feedback: string;
  strengths: string[];
  improvements: string[];
  suggestedPhrases: string[];
}

export interface CoverLetterRefineRequest {
  currentCoverLetter: string;
  refinementPrompt: string;
  jobTitle: string;
  jobDescription?: string;
}

export interface CoverLetterRefineResponse {
  refinedCoverLetter: string;
}
