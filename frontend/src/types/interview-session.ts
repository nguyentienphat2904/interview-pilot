export type AppStep =
    | "HOME"
    | "ANALYSIS"
    | "SETUP"
    | "INTERVIEW"
    | "REPORT";

export type InterviewType =
    | "TECHNICAL"
    | "BEHAVIORAL"
    | "MIXED";

export type InterviewDifficulty =
    | "EASY"
    | "MEDIUM"
    | "HARD";

export type InterviewLanguage =
    | "EN"
    | "VI";

export type QuestionCategory =
    | "TECHNICAL"
    | "BEHAVIORAL";

export interface CandidateExperience {
    company: string;
    role: string;
    description: string;
}

export interface CandidateProject {
    name: string;
    description: string;
    technologies: string[];
}

export interface CandidateEducation {
    university: string;
    degree: string;
    major: string;
    gpa: string;
}

export interface CandidateProfile {
    summary: string;
    skills: string[];
    experiences: CandidateExperience[];
    projects: CandidateProject[];
    education: CandidateEducation | null;
    certifications: string[];
}

export type JobSeniority =
    | "INTERN"
    | "FRESHER"
    | "JUNIOR"
    | "MID"
    | "SENIOR"
    | "LEAD"
    | "MANAGER"
    | "UNKNOWN";

export interface JobDescription {
    position: string;
    seniority: JobSeniority;
    minimumYearsOfExperience: number;
    requiredSkills: string[];
    preferredSkills: string[];
}

export interface MatchReport {
    overallScore: number;
    strongMatches: string[];
    partialMatches: string[];
    notDemonstrated: string[];
    recommendations: string[];
    priorityTopics: string[];
    summary: string;
}

export interface InterviewDistribution {
    difficulty: InterviewDifficulty;
    questionCount: number;
}

export interface InterviewConfig {
    type: InterviewType;
    language: InterviewLanguage;
    distributions: InterviewDistribution[];
}

export interface InterviewQuestion {
    id: string;
    content: string;
    category: QuestionCategory;
    difficulty: InterviewDifficulty;
}

export interface InterviewAnswer {
    questionId: string;
    content: string;
    submittedAt: string;
}

export interface AnswerEvaluation {
    questionId: string;
    score: number;
    level: string;
    feedback: string;
    strengths: string;
    improvements: string;
}

export interface PreviousEvaluation {
    score: number;
    level: string;
    feedback: string;
    strengths: string;
    improvements: string;
}

export interface InterviewSession {
    version: number;
    step: AppStep;
    candidateProfile: CandidateProfile | null;
    jobDescription: JobDescription | null;
    matchReport: MatchReport | null;
    config: InterviewConfig | null;
    interviewPlan: InterviewPlan | null;
    questions: InterviewQuestion[];
    answers: InterviewAnswer[];
    evaluations: AnswerEvaluation[];
    currentQuestionIndex: number;
    finalReport: FinalReport | null;
}

export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}

export interface InterviewPlan {
    totalQuestions: number;
    estimatedDuration: number;
    sections: InterviewPlanSection[];
}

export interface InterviewPlanSection {
    category: string;
    questionCount: number;
    difficulty: InterviewDifficulty;
}

export interface CategoryScore {
    category: string;
    score: number;
}

export interface QuestionReview {
    questionId: string;
    question: string;
    userAnswer: string;
    score: number;
    strengths: string[];
    areasToImprove: string[];
    betterAnswer: string;
    improvementTips: string[];
}

export interface FinalReport {
    overallScore: number;
    categoryScores: CategoryScore[];
    strengths: string[];
    areasToImprove: string[];
    recommendedNextSteps: string[];
    questionReviews: QuestionReview[];
}