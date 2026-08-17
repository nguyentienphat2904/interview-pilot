"use client";

import {
    useEffect,
    useRef,
    useState,
} from "react";

import {
    useRouter,
} from "next/navigation";

import {
    AlertCircle,
    ArrowRight,
    CheckCircle2,
    Clock3,
    Lightbulb,
    LoaderCircle,
    LogOut,
    MessageSquareText,
    Sparkles,
    TrendingUp,
} from "lucide-react";

import {
    toast,
} from "sonner";

import {
    AppShell,
} from "@/components/layout/app-shell";

import {
    InterviewAnswerForm,
} from "@/components/interview/interview-answer-form";

import {
    InterviewProgress,
} from "@/components/interview/interview-progress";

import {
    InterviewQuestionCard,
} from "@/components/interview/interview-question-card";

import {
    Button,
} from "@/components/ui/button";

import {
    useInterviewSession,
} from "@/hooks/use-interview-session";
import { evaluateAnswer, generateInterviewQuestion } from "@/lib/api/interview-api";

export default function InterviewPage() {
    const router = useRouter();

    const {
        session,
        isHydrated,
        updateSession,
    } = useInterviewSession();


    const [isGeneratingQuestion, setIsGeneratingQuestion] = useState(false);
    const [generationError, setGenerationError] = useState(false);
    const generationRef = useRef(false);
    const [showEvaluation, setShowEvaluation] = useState(false);
    const [isEvaluating, setIsEvaluating] = useState(false);

    useEffect(() => {
        if (!isHydrated) { return; }

        const canStart = Boolean(session.candidateProfile) &&
            Boolean(session.jobDescription) &&
            Boolean(session.matchReport) &&
            Boolean(session.config) &&
            Boolean(session.interviewPlan);


        if (!canStart) {
            router.replace("/analysis");
            return;
        }
        const currentQuestion = session.questions[session.currentQuestionIndex];

        if (currentQuestion) { return; }
        if (session.currentQuestionIndex >= session.interviewPlan!.totalQuestions) { return; }

        if (generationRef.current) {
            return;
        }

        let cancelled = false;

        const generateQuestion = async () => {
            generationRef.current = true;
            setIsGeneratingQuestion(true);
            setGenerationError(false);
            try {
                let currentDifficulty = session.config!.distributions[0].difficulty;
                let questionOffset = 0;
                for (const section of session.interviewPlan!.sections) {
                    const sectionEnd = questionOffset + section.questionCount;
                    if (session.currentQuestionIndex < sectionEnd) {
                        currentDifficulty = section.difficulty;
                        break;
                    }
                    questionOffset = sectionEnd;
                }
                const previousEvaluation = null;
                const question = await generateInterviewQuestion({
                    candidateProfile: session.candidateProfile!,
                    jobDescription: session.jobDescription!,
                    interviewConfiguration: session.config!,
                    interviewPlan: session.interviewPlan!,
                    currentQuestionIndex: session.currentQuestionIndex,
                    currentDifficulty,
                    previousEvaluation,
                    previousQuestions: session.questions,
                });
                if (cancelled) { return; }

                updateSession((current) => {
                    const alreadyExists = current.questions.some((item) => item.id === question.id);
                    if (alreadyExists) {
                        return current;
                    }
                    return {
                        ...current,
                        questions: [
                            ...current.questions,
                            question,
                        ],
                    };
                });

            } catch (error) {
                console.error("Failed to generate interview question:", error);
                if (!cancelled) {
                    setGenerationError(true);
                    toast.error("Failed to generate interview question.");
                }

            } finally {
                if (!cancelled) {
                    setIsGeneratingQuestion(false);
                }
                generationRef.current = false;
            }
        };
        generateQuestion();
        return () => {
            cancelled = true;
        };
    }, [
        isHydrated,
        router,
        session.candidateProfile,
        session.jobDescription,
        session.matchReport,
        session.config,
        session.interviewPlan,
        session.currentQuestionIndex,
        session.questions,
        updateSession,
    ]);


    if (!isHydrated) {
        return (
            <AppShell
                currentStep="INTERVIEW"
            >
                <div className="flex min-h-96 items-center justify-center">
                    <div className="size-7 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                </div>
            </AppShell>
        );
    }


    const canStart =
        Boolean(session.candidateProfile) &&
        Boolean(session.jobDescription) &&
        Boolean(session.matchReport) &&
        Boolean(session.config) &&
        Boolean(session.interviewPlan);


    if (!canStart) { return null; }
    const currentIndex = session.currentQuestionIndex;
    const currentQuestion = session.questions[currentIndex];

    if (isGeneratingQuestion && !currentQuestion) {
        return (
            <AppShell
                currentStep="INTERVIEW"
            >
                <section className="pb-16">
                    <div className="mx-auto flex min-h-96 max-w-4xl items-center justify-center">
                        <div className="flex flex-col items-center gap-4 text-center">
                            <LoaderCircle className="size-8 animate-spin text-primary" />

                            <div>
                                <p className="font-medium">
                                    Preparing your question...
                                </p>

                                <p className="mt-1 text-sm text-muted-foreground">
                                    The AI is generating a personalized question.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </AppShell>
        );
    }

    if (generationError && !currentQuestion) {
        return (
            <AppShell
                currentStep="INTERVIEW"
            >
                <section className="pb-16">
                    <div className="mx-auto flex min-h-96 max-w-4xl items-center justify-center">
                        <div className="text-center">
                            <p className="font-medium">
                                Unable to prepare the question.
                            </p>

                            <Button
                                className="mt-4"
                                onClick={() => { setGenerationError(false); }}
                            >
                                Try again
                            </Button>
                        </div>
                    </div>
                </section>
            </AppShell>
        );
    }
    if (!currentQuestion) { return null; }

    const currentAnswer = session.answers.find(
        (answer) => answer.questionId === currentQuestion.id
    );
    const currentEvaluation = session.evaluations.find(
        (evaluation) => evaluation.questionId === currentQuestion.id);
    const isLastQuestion = currentIndex === session.interviewPlan!.totalQuestions - 1;
    const handleSubmitAnswer = async (content: string) => {
        const nextAnswer = {
            questionId: currentQuestion.id,
            content,
            submittedAt: new Date().toISOString(),
        }
        const existingAnswerIndex = session.answers.findIndex((answer) => answer.questionId === currentQuestion.id);
        const nextAnswers = [...session.answers];
        if (existingAnswerIndex >= 0) {
            nextAnswers[existingAnswerIndex] = nextAnswer;
        } else {
            nextAnswers.push(nextAnswer);
        }

        try {
            if (!session.candidateProfile || !session.jobDescription || !session.config) return;
            setIsEvaluating(true);
            const evaluation = await evaluateAnswer({
                candidateProfile: session.candidateProfile,
                jobDescription: session.jobDescription,
                interviewConfiguration: session.config,
                question: currentQuestion,
                answer: content
            });
            const nextEvaluation = {
                questionId: currentQuestion.id,
                score: evaluation.score,
                level: evaluation.level,
                feedback: evaluation.feedback,
                strengths: evaluation.strengths,
                improvements: evaluation.improvements,
            }
            updateSession((current) => {
                const existingEvaluationIndex = current.evaluations.findIndex((item) => item.questionId === currentQuestion.id);
                const nextEvaluations = [...current.evaluations];
                if (existingEvaluationIndex >= 0) {
                    nextEvaluations[existingEvaluationIndex] = nextEvaluation;
                } else {
                    nextEvaluations.push(nextEvaluation);
                }
                return {
                    ...current,
                    answers: nextAnswers,
                    evaluations: nextEvaluations,
                }
            });
            setShowEvaluation(true);
        } catch (error) {
            console.error("Failed to evaluate answer:", error);
            toast.error("Failed to evaluate your answer. Please try again.");
        } finally {
            setIsEvaluating(false);
        }
    };

    const handleNextQuestion = () => {
        if (!currentEvaluation) {
            return;
        }

        if (isLastQuestion) {
            updateSession({ step: "REPORT" });
            router.push("/report");
            return;
        }
        setShowEvaluation(false);
        updateSession({
            currentQuestionIndex: currentIndex + 1,
        });
    };

    const handleEndInterview = () => {
        updateSession({ step: "REPORT" });
        router.push("/report");
    };


    return (
        <AppShell
            currentStep="INTERVIEW"
        >
            <section className="pb-16">
                <div className="mx-auto max-w-4xl">
                    <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Clock3 className="size-4" />
                                AI Mock Interview
                            </div>

                            <h1 className="mt-2 text-2xl font-bold tracking-tight">
                                Answer at your own pace
                            </h1>
                        </div>

                        <Button
                            variant="outline"
                            onClick={handleEndInterview}
                        >
                            <LogOut className="size-4" />
                            End interview
                        </Button>
                    </div>


                    <div className="rounded-xl border bg-card p-5">
                        <InterviewProgress
                            current={currentIndex + 1}
                            total={session.interviewPlan!.totalQuestions}
                        />
                    </div>


                    <div className="mt-6">
                        <InterviewQuestionCard
                            question={currentQuestion}

                        />
                    </div>

                    <div className="mt-6 rounded-xl border bg-card p-6 sm:p-8">
                        <InterviewAnswerForm
                            key={currentQuestion.id}
                            initialValue={currentAnswer?.content ?? ""}
                            isLastQuestion={isLastQuestion}
                            isSubmitting={isEvaluating}
                            disabled={Boolean(currentEvaluation) || isEvaluating}
                            onSubmit={handleSubmitAnswer}
                        />
                    </div>

                    {showEvaluation && currentEvaluation && (
                        <div className="mt-6 space-y-3">
                            <div className="flex items-center gap-2">
                                <Sparkles className="size-5 text-primary" />

                                <h2 className="text-lg font-semibold">
                                    AI Evaluation
                                </h2>
                            </div>

                            {/* Score */}
                            <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-4">
                                <div className="flex items-start gap-3">
                                    <div className="rounded-lg bg-blue-500/10 p-2">
                                        <TrendingUp className="size-5 text-blue-600 dark:text-blue-400" />
                                    </div>

                                    <div>
                                        <p className="text-sm font-medium text-blue-700 dark:text-blue-300">
                                            Score
                                        </p>

                                        <p className="mt-1 text-2xl font-bold">
                                            {currentEvaluation.score}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Level */}
                            <div className="rounded-xl border border-violet-500/20 bg-violet-500/5 p-4">
                                <div className="flex items-start gap-3">
                                    <div className="rounded-lg bg-violet-500/10 p-2">
                                        <Sparkles className="size-5 text-violet-600 dark:text-violet-400" />
                                    </div>

                                    <div>
                                        <p className="text-sm font-medium text-violet-700 dark:text-violet-300">
                                            Level
                                        </p>

                                        <p className="mt-1 text-sm font-semibold">
                                            {currentEvaluation.level}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Feedback */}
                            <div className="rounded-xl border border-sky-500/20 bg-sky-500/5 p-4">
                                <div className="flex items-start gap-3">
                                    <div className="rounded-lg bg-sky-500/10 p-2">
                                        <MessageSquareText className="size-5 text-sky-600 dark:text-sky-400" />
                                    </div>

                                    <div className="min-w-0">
                                        <p className="text-sm font-medium text-sky-700 dark:text-sky-300">
                                            Feedback
                                        </p>

                                        <p className="mt-1 text-sm leading-6 text-muted-foreground">
                                            {currentEvaluation.feedback}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Strengths */}
                            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
                                <div className="flex items-start gap-3">
                                    <div className="rounded-lg bg-emerald-500/10 p-2">
                                        <CheckCircle2 className="size-5 text-emerald-600 dark:text-emerald-400" />
                                    </div>

                                    <div className="min-w-0">
                                        <p className="text-sm font-medium text-emerald-700 dark:text-emerald-300">
                                            Strengths
                                        </p>

                                        <p className="mt-1 text-sm leading-6 text-muted-foreground">
                                            {currentEvaluation.strengths}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Improvements */}
                            <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
                                <div className="flex items-start gap-3">
                                    <div className="rounded-lg bg-amber-500/10 p-2">
                                        <Lightbulb className="size-5 text-amber-600 dark:text-amber-400" />
                                    </div>

                                    <div className="min-w-0">
                                        <p className="text-sm font-medium text-amber-700 dark:text-amber-300">
                                            Improvements
                                        </p>

                                        <p className="mt-1 text-sm leading-6 text-muted-foreground">
                                            {currentEvaluation.improvements}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end pt-3">
                                <Button
                                    size="lg"
                                    onClick={handleNextQuestion}
                                >
                                    {isLastQuestion ? "View report" : "Next question"}

                                    <ArrowRight className="size-4" />
                                </Button>
                            </div>
                        </div>
                    )}

                    <div className="mt-5 flex items-start gap-3 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
                        <AlertCircle className="mt-0.5 size-4 shrink-0 text-amber-600" />

                        <p className="text-sm leading-6 text-muted-foreground">
                            Your answers are saved in the current browser session.
                            Closing this tab will clear the interview data.
                        </p>
                    </div>
                </div>
            </section>
        </AppShell>
    );
}