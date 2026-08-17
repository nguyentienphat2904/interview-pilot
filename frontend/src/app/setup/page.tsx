"use client";

import {
    useEffect,
    useState,
} from "react";

import {
    useRouter,
} from "next/navigation";

import {
    AppShell,
} from "@/components/layout/app-shell";

import {
    InterviewSetupForm,
} from "@/components/setup/interview-setup-form";

import {
    InterviewSummaryCard,
} from "@/components/setup/interview-summary-card";

import {
    useInterviewSession,
} from "@/hooks/use-interview-session";

import type {
    InterviewConfig,
} from "@/types/interview-session";
import { createInterviewPlan } from "@/lib/api/interview-api";

export default function SetupPage() {
    const router = useRouter();

    const {
        session,
        isHydrated,
        updateSession,
    } = useInterviewSession();

    const [isStarting, setIsStarting] = useState(false);

    useEffect(() => {
        if (!isHydrated) {
            return;
        }

        const hasAnalysis = Boolean(session.candidateProfile) && Boolean(session.jobDescription) && Boolean(session.matchReport);

        if (!hasAnalysis) {
            router.replace("/analysis");
        }
    }, [
        isHydrated,
        router,
        session.candidateProfile,
        session.jobDescription,
        session.matchReport,
    ]);

    const handleStart = async (config: InterviewConfig,) => {
        if (!session.candidateProfile || !session.jobDescription || !session.matchReport) {
            return;
        }
        try {
            setIsStarting(true);
            const interviewPlan = await createInterviewPlan({
                candidateProfile: session.candidateProfile,
                jobDescription: session.jobDescription,
                matchReport: session.matchReport,
                interviewConfiguration: config,
            });
            console.log(interviewPlan);
            updateSession({
                step: "INTERVIEW",
                config,
                interviewPlan,
                currentQuestionIndex: 0,
                questions: [],
                answers: [],
                evaluations: [],
            });
            router.push("/interview");
        } catch (error) {
            console.error("Failed to create interview plan:", error);
        } finally {
            setIsStarting(false);
        }
    };

    if (!isHydrated) {
        return (
            <AppShell
                currentStep="SETUP"
            >
                <div className="flex min-h-96 items-center justify-center">
                    <div className="size-7 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                </div>
            </AppShell>
        );
    }

    const hasAnalysis = Boolean(session.candidateProfile) && Boolean(session.jobDescription) && Boolean(session.matchReport);

    if (!hasAnalysis) {
        return null;
    }

    return (
        <AppShell
            currentStep="SETUP"
        >
            <section className="pb-16">
                <div className="mx-auto max-w-3xl text-center">
                    <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                        Configure your interview
                    </h1>

                    <p className="mt-4 text-muted-foreground">
                        Customize the interview based  on your goals before you begin.
                    </p>
                </div>

                <div className="mt-10 grid items-start gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
                    <aside className="lg:sticky lg:top-24">
                        <InterviewSummaryCard
                            session={session}
                        />
                    </aside>

                    <InterviewSetupForm
                        initialConfig={session.config}
                        isStarting={isStarting}
                        onStart={handleStart}
                    />
                </div>
            </section>
        </AppShell>
    );
}