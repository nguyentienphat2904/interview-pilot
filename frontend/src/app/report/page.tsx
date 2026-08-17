"use client";

import {
    useEffect,
    useState,
} from "react";

import {
    useRouter,
} from "next/navigation";

import {
    ArrowRight,
    BarChart3,
    DownloadIcon,
    RotateCcw,
} from "lucide-react";

import {
    AppShell,
} from "@/components/layout/app-shell";

import {
    QuestionEvaluationCard,
} from "@/components/report/question-evaluation-card";

import {
    ReportScoreCard,
} from "@/components/report/report-score-card";

import {
    Button,
} from "@/components/ui/button";

import {
    useInterviewSession,
} from "@/hooks/use-interview-session";
import { generateFinalReport, InterviewResponse } from "@/lib/api/final-report-api";
import { InterviewReportPDF } from "@/components/report/interview-report-pdf";
import { PDFDownloadLink } from "@react-pdf/renderer";

export default function ReportPage() {
    const router = useRouter();

    const {
        session,
        isHydrated,
        updateSession,
        resetSession,
    } = useInterviewSession();

    const [isGenerating, setIsGenerating] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!isHydrated) {
            return;
        }

        if (session.answers.length === 0) {
            router.replace("/analysis");
            return;
        }

        // Already generated -> don't call API again.
        if (session.finalReport) {
            return;
        }

        if (
            !session.candidateProfile ||
            !session.jobDescription ||
            session.questions.length === 0 ||
            session.answers.length === 0 ||
            session.evaluations.length === 0
        ) {
            return;
        }

        const createFinalReport = async () => {
            setIsGenerating(true);
            setError(null);

            try {
                const interviewResponse: InterviewResponse[] =
                    session.questions
                        .map((question) => {
                            const answer =
                                session.answers.find(
                                    (item) =>
                                        item.questionId === question.id,
                                );

                            const evaluation =
                                session.evaluations.find(
                                    (item) =>
                                        item.questionId === question.id,
                                );

                            if (!answer || !evaluation) {
                                return null;
                            }

                            return {
                                questionId: question.id,

                                question: {
                                    id: question.id,
                                    category: question.category,
                                    difficulty: question.difficulty,
                                    content: question.content,
                                },

                                userAnswer: answer.content,

                                evaluation,
                            };
                        })
                        .filter(
                            (
                                item,
                            ): item is InterviewResponse =>
                                item !== null,
                        );

                if (interviewResponse.length === 0) {
                    throw new Error(
                        "No interview responses available.",
                    );
                }
                if (!session.candidateProfile || !session.jobDescription)
                    throw new Error("Candidate profile or job description not found.");

                const response = await generateFinalReport({
                    candidateProfile: session.candidateProfile,
                    jobDescription: session.jobDescription,
                    interviewResponse,
                });

                updateSession({
                    step: "REPORT",
                    finalReport: response,
                });
            } catch (error) {
                console.error(
                    "Failed to generate final report:",
                    error,
                );

                setError(
                    "Failed to generate the final report.",
                );
            } finally {
                setIsGenerating(false);
            }
        };

        createFinalReport();
    }, [
        isHydrated,
        router,
        session.answers,
        session.candidateProfile,
        session.evaluations,
        session.finalReport,
        session.jobDescription,
        session.questions,
        updateSession,
    ]);

    const handleNewInterview = () => {
        resetSession();
        router.push("/analysis");
    };

    if (!isHydrated || isGenerating) {
        return (
            <AppShell currentStep="REPORT">
                <div className="flex min-h-96 flex-col items-center justify-center">
                    <div className="size-7 animate-spin rounded-full border-2 border-primary border-t-transparent" />

                    <p className="mt-4 text-sm text-muted-foreground">
                        {isGenerating
                            ? "Generating your final report..."
                            : "Loading report..."}
                    </p>
                </div>
            </AppShell>
        );
    }

    if (error) {
        return (
            <AppShell currentStep="REPORT">
                <div className="flex min-h-96 flex-col items-center justify-center text-center">
                    <h1 className="text-xl font-bold">
                        Unable to generate report
                    </h1>

                    <p className="mt-2 text-sm text-muted-foreground">
                        {error}
                    </p>

                    <Button
                        className="mt-6"
                        onClick={() => window.location.reload()}
                    >
                        Try again
                    </Button>
                </div>
            </AppShell>
        );
    }

    const report = session.finalReport;

    if (!report) {
        return (
            <AppShell currentStep="REPORT">
                <div className="flex min-h-96 items-center justify-center">
                    <p className="text-sm text-muted-foreground">
                        No report available.
                    </p>
                </div>
            </AppShell>
        );
    }

    return (
        <AppShell currentStep="REPORT">
            <section className="pb-16">
                <div className="mx-auto max-w-4xl">

                    {/* Header */}

                    <div className="text-center">
                        <div className="mx-auto flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <BarChart3 className="size-6" />
                        </div>

                        <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
                            Interview report
                        </h1>

                        <p className="mt-3 text-muted-foreground">
                            Review your performance and identify the
                            areas to improve.
                        </p>
                    </div>

                    {/* Overall score */}

                    <div className="mt-8">
                        <ReportScoreCard
                            score={report.overallScore}
                        />
                    </div>

                    {/* Summary */}

                    <div className="mt-8 grid gap-5 md:grid-cols-2">
                        <div className="rounded-xl border bg-card p-6">
                            <p className="text-sm text-muted-foreground">
                                Questions answered
                            </p>

                            <p className="mt-2 text-3xl font-bold">
                                {session.answers.length}
                            </p>
                        </div>

                        <div className="rounded-xl border bg-card p-6">
                            <p className="text-sm text-muted-foreground">
                                Target role
                            </p>

                            <p className="mt-2 text-lg font-semibold">
                                {session.jobDescription?.position ??
                                    "Not available"}
                            </p>
                        </div>
                    </div>

                    {/* Category scores */}

                    {report.categoryScores.length > 0 && (
                        <div className="mt-10">
                            <h2 className="text-xl font-bold">
                                Performance by category
                            </h2>

                            <div className="mt-5 grid gap-4 sm:grid-cols-2">
                                {report.categoryScores.map(
                                    (category) => (
                                        <div
                                            key={category.category}
                                            className="rounded-xl border bg-card p-5"
                                        >
                                            <div className="flex items-center justify-between">
                                                <span className="font-medium">
                                                    {category.category}
                                                </span>

                                                <span className="font-bold">
                                                    {category.score.toFixed(1)}
                                                    /10
                                                </span>
                                            </div>

                                            <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
                                                <div
                                                    className="h-full rounded-full bg-primary"
                                                    style={{
                                                        width: `${Math.min(
                                                            category.score * 10,
                                                            100,
                                                        )}%`,
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    ),
                                )}
                            </div>
                        </div>
                    )}

                    {/* Strengths + Areas */}

                    <div className="mt-10 grid gap-5 md:grid-cols-2">

                        <div className="rounded-xl border bg-card p-6">
                            <h2 className="text-lg font-bold">
                                Strengths
                            </h2>

                            <ul className="mt-4 space-y-3">
                                {report.strengths.map(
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

                        <div className="rounded-xl border bg-card p-6">
                            <h2 className="text-lg font-bold">
                                Areas to improve
                            </h2>

                            <ul className="mt-4 space-y-3">
                                {report.areasToImprove.map(
                                    (area, index) => (
                                        <li
                                            key={index}
                                            className="text-sm text-muted-foreground"
                                        >
                                            • {area}
                                        </li>
                                    ),
                                )}
                            </ul>
                        </div>
                    </div>

                    {/* Recommended next steps */}

                    <div className="mt-5 rounded-xl border bg-card p-6">
                        <h2 className="text-lg font-bold">
                            Recommended next steps
                        </h2>

                        <ol className="mt-4 space-y-3">
                            {report.recommendedNextSteps.map(
                                (step, index) => (
                                    <li
                                        key={index}
                                        className="flex gap-3 text-sm text-muted-foreground"
                                    >
                                        <span className="font-semibold text-foreground">
                                            {index + 1}.
                                        </span>

                                        <span>{step}</span>
                                    </li>
                                ),
                            )}
                        </ol>
                    </div>

                    {/* Question reviews */}

                    <div className="mt-10">
                        <h2 className="text-xl font-bold">
                            Question-by-question feedback
                        </h2>

                        <p className="mt-2 text-sm text-muted-foreground">
                            Review your answer, evaluation, and a
                            stronger example answer for each question.
                        </p>

                        <div className="mt-5 space-y-4">
                            {session.questions.map(
                                (question, index) => {
                                    const review =
                                        report.questionReviews.find(
                                            (item) =>
                                                item.questionId ===
                                                question.id,
                                        );

                                    if (!review) {
                                        return null;
                                    }

                                    return (
                                        <QuestionEvaluationCard
                                            key={question.id}
                                            index={index}
                                            question={question}
                                            answer={review.userAnswer}
                                            review={review}
                                        />
                                    );
                                },
                            )}
                        </div>
                    </div>

                    {/* Actions */}

                    <div className="mt-10 border-t pt-8">
                        <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
                            {session.finalReport && session.jobDescription && (
                                <PDFDownloadLink
                                    document={
                                        <InterviewReportPDF
                                            report={session.finalReport}
                                            jobDescription={session.jobDescription}
                                        />
                                    }
                                    fileName="interview-report.pdf"
                                >
                                    {({ loading }) => (
                                        <Button
                                            nativeButton={false}
                                            variant="outline"
                                            size="lg"
                                            className="w-full sm:w-auto"
                                            disabled={loading}
                                            render={
                                                <span>
                                                    <DownloadIcon className="size-4" />
                                                    {loading ? "Generating PDF..." : "Download Report"}
                                                </span>
                                            }
                                        />
                                    )}
                                </PDFDownloadLink>
                            )}

                            <Button
                                variant="outline"
                                size="lg"
                                className="w-full sm:w-auto"
                                onClick={handleNewInterview}
                            >
                                <RotateCcw className="size-4" />
                                Start new interview
                            </Button>

                            <Button
                                size="lg"
                                className="w-full sm:w-auto"
                                onClick={() =>
                                    router.push("/analysis")
                                }
                            >
                                Analyze another role
                                <ArrowRight className="size-4" />
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </AppShell>
    );
}