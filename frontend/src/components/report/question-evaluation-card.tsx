import {
    CheckCircle2,
    ChevronDown,
    CircleAlert,
} from "lucide-react";

import {
    Badge,
} from "@/components/ui/badge";

import {
    Card,
    CardContent,
} from "@/components/ui/card";

import type {
    AnswerEvaluation,
    InterviewQuestion,
    QuestionReview,
} from "@/types/interview-session";

interface QuestionEvaluationCardProps {
    index: number;
    question: InterviewQuestion;
    answer: string;
    review: QuestionReview;
}

export function QuestionEvaluationCard({
    index,
    question,
    answer,
    review,
}: QuestionEvaluationCardProps) {
    return (
        <Card>
            <CardContent className="p-6">
                <div className="flex items-start justify-between gap-5">
                    <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                            <Badge variant="secondary">
                                Question {index + 1}
                            </Badge>

                            <Badge
                                variant="outline"
                                className="border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-400"
                            >
                                {question.category}
                            </Badge>

                            <Badge
                                variant="outline"
                                className={
                                    question.difficulty === "EASY"
                                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                                        : question.difficulty === "MEDIUM"
                                            ? "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400"
                                            : "border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-400"
                                }
                            >
                                {question.difficulty}
                            </Badge>
                        </div>

                        <h3 className="mt-3 font-semibold leading-6">
                            {question.content}
                        </h3>
                    </div>

                    <div className="flex size-12 shrink-0 flex-col items-center justify-center rounded-xl bg-primary/10">
                        <span className="text-lg font-bold text-primary">
                            {review.score}
                        </span>

                        <span className="text-[10px] text-muted-foreground">
                            SCORE
                        </span>
                    </div>
                </div>

                <details className="group mt-5">
                    <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-medium">
                        <ChevronDown className="size-4 transition-transform group-open:rotate-180" />

                        View answer and feedback
                    </summary>

                    <div className="mt-5 space-y-6">

                        {/* User answer */}

                        <div>
                            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                                Your answer
                            </p>

                            <p className="mt-2 rounded-lg bg-muted/50 p-4 text-sm leading-6">
                                {answer}
                            </p>
                        </div>

                        {/* Strengths */}

                        {review.strengths.length > 0 && (
                            <div>
                                <div className="flex items-center gap-2">
                                    <CheckCircle2 className="size-4 text-emerald-600" />

                                    <p className="text-sm font-semibold">
                                        Strengths
                                    </p>
                                </div>

                                <ul className="mt-3 space-y-2">
                                    {review.strengths.map(
                                        (strength, index) => (
                                            <li
                                                key={index}
                                                className="text-sm text-muted-foreground"
                                            >
                                                • {strength}
                                            </li>
                                        ),
                                    )}
                                </ul>
                            </div>
                        )}

                        {/* Areas to improve */}

                        {review.areasToImprove.length > 0 && (
                            <div>
                                <div className="flex items-center gap-2">
                                    <CircleAlert className="size-4 text-amber-600" />

                                    <p className="text-sm font-semibold">
                                        Improvements
                                    </p>
                                </div>

                                <ul className="mt-3 space-y-2">
                                    {review.areasToImprove.map(
                                        (improvement, index) => (
                                            <li
                                                key={index}
                                                className="text-sm text-muted-foreground"
                                            >
                                                • {improvement}
                                            </li>
                                        ),
                                    )}
                                </ul>
                            </div>
                        )}

                        {/* Better answer */}

                        <div>
                            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                                Better answer
                            </p>

                            <div className="mt-2 rounded-lg border bg-primary/5 p-4 text-sm leading-6">
                                {review.betterAnswer}
                            </div>
                        </div>

                        {/* Improvement tips */}

                        {review.improvementTips.length > 0 && (
                            <div>
                                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                                    Improvement tips
                                </p>

                                <ul className="mt-3 space-y-2">
                                    {review.improvementTips.map(
                                        (tip, index) => (
                                            <li
                                                key={index}
                                                className="text-sm text-muted-foreground"
                                            >
                                                • {tip}
                                            </li>
                                        ),
                                    )}
                                </ul>
                            </div>
                        )}
                    </div>
                </details>
            </CardContent>
        </Card>
    );
}