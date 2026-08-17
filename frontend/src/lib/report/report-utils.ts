import type {
    AnswerEvaluation,
} from "@/types/interview-session";

export function calculateOverallScore(
    evaluations:
        AnswerEvaluation[],
): number {
    if (evaluations.length === 0) {
        return 0;
    }

    const total = evaluations.reduce((sum, evaluation) => sum + evaluation.overallScore, 0);

    return Math.round(total / evaluations.length);
}

export function getScoreLabel(score: number): string {
    if (score >= 90) {
        return "Excellent";
    }

    if (score >= 80) {
        return "Strong";
    }

    if (score >= 70) {
        return "Good";
    }

    if (score >= 60) {
        return "Developing";
    }

    return "Needs Practice";
}

export function getScoreDescription(score: number): string {
    if (score >= 90) {
        return "You are well prepared for this role.";
    }

    if (score >= 80) {
        return "You demonstrated strong interview readiness.";
    }

    if (score >= 70) {
        return "You have a solid foundation with several areas to improve.";
    }

    if (score >= 60) {
        return "You should practice the weaker areas before interviewing.";
    }

    return "Focus on improving your core interview skills.";
}