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
    ArrowRight,
    LoaderCircle,
    ShieldCheck,
    Sparkles,
} from "lucide-react";

import {
    CVUploadCard,
} from "@/components/analysis/cv-upload-card";

import {
    JobDescriptionCard,
} from "@/components/analysis/job-description-card";

import {
    AppShell,
} from "@/components/layout/app-shell";

import {
    Button,
} from "@/components/ui/button";

import {
    useInterviewSession,
} from "@/hooks/use-interview-session";
import { extractCv } from "@/lib/api/cv-api";
import { extractJobDescription } from "@/lib/api/jd-api";
import { analyzeMatch } from "@/lib/api/match-api";

interface FormErrors {
    file?: string;

    jobDescription?: string;
}

export default function AnalysisPage() {
    const router = useRouter();

    const { session, isHydrated, updateSession } = useInterviewSession();

    const [file, setFile] = useState<File | null>(null);
    const [jobDescription, setJobDescription] = useState("");

    const [errors, setErrors] = useState<FormErrors>({});

    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [isExtractingCV, setIsExtractingCV] = useState(false);
    const [isExtractingJD, setIsExtractingJD] = useState(false);

    const jdRequestId = useRef(0);

    const handleCVChance = async (selectedFile: File | null) => {
        setFile(selectedFile);
        setErrors((current) => ({
            ...current,
            file: undefined,
        }));
        if (!selectedFile) { return; }

        setIsExtractingCV(true);

        try {
            const candidateProfile = await extractCv(selectedFile);
            updateSession({ candidateProfile });
        } catch (error) {
            console.error("Failed to extract CV:", error);
            setErrors((current) => ({
                ...current,
                file: "Failed to extract CV. Please try again.",
            }))
        } finally {
            setIsExtractingCV(false);
        }
    };

    useEffect(() => {
        if (!isHydrated) { return; }
        const content = jobDescription.trim();
        if (content.length < 50) {
            return;
        }
        const requestId = ++jdRequestId.current;
        const timer = window.setTimeout(
            async () => {
                setIsExtractingJD(true);
                try {
                    const extractedJobDescription = await extractJobDescription(content);
                    if (requestId != jdRequestId.current) { return; }
                    updateSession({
                        jobDescription: extractedJobDescription,
                    });
                    setErrors((current) => ({
                        ...current,
                        jobDescription: undefined,
                    }));
                } catch (error) {
                    if (requestId !== jdRequestId.current) { return; }
                    console.error("Failed to extract job description: ", error);
                    setErrors((current) => ({
                        ...current,
                        jobDescription: "Failed to process the job description",
                    }));
                } finally {
                    if (requestId === jdRequestId.current) {
                        setIsExtractingJD(false);
                    }
                }
            },
            800,
        );

        return () => {
            window.clearTimeout(timer);
        };
    }, [jobDescription, isHydrated, updateSession]);

    const validateForm = () => {
        const nextErrors: FormErrors = {};

        if (!file) {
            nextErrors.file = "Please upload your CV.";
        }

        if (jobDescription.trim().length < 50
        ) {
            nextErrors.jobDescription = "Please enter at least 50 characters.";
        }

        setErrors(nextErrors);

        return (
            Object.keys(nextErrors).length === 0
        );
    };

    const handleAnalyze = async () => {
        if (!validateForm()) {
            return;
        }

        if (!session.candidateProfile || !session.jobDescription) {
            setErrors({
                jobDescription:
                    "Please wait until your CV and job description have been processed.",
            });

            return;
        }

        setIsAnalyzing(true);

        try {
            const matchReport = await analyzeMatch(session.candidateProfile, session.jobDescription);
            updateSession({
                matchReport,
                step: "SETUP",
            });
            router.push("/setup")
        } catch (error) {
            console.error("Failed to analyze CV-JD match:", error);

            setErrors({
                jobDescription: "Failed to analyze your match. Please try again.",
            });
        } finally {
            setIsAnalyzing(false);
        }
    };

    return (
        <AppShell currentStep="ANALYSIS">
            <section className="pb-16">
                <div className="mx-auto max-w-3xl text-center">
                    <div className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground">
                        <Sparkles className="size-3.5 text-primary" />

                        Personalized interview preparation
                    </div>

                    <h1 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
                        Tell us about your next opportunity
                    </h1>

                    <p className="mt-4 text-base leading-7 text-muted-foreground">
                        Upload your CV and paste the job description. AI will analyze your profile and prepare a personalized interview.
                    </p>
                </div>

                <div className="mt-10 grid gap-6 lg:grid-cols-2">
                    <CVUploadCard
                        file={file}
                        error={errors.file}
                        isExtracting={isExtractingCV}
                        onFileChange={handleCVChance}
                    />

                    <JobDescriptionCard
                        value={jobDescription}
                        error={errors.jobDescription}
                        isExtracting={isExtractingJD}
                        onChange={(value) => {
                            setJobDescription(value);
                            setErrors((current) => ({
                                ...current,
                                jobDescription: undefined,
                            }));
                        }}
                    />
                </div>

                <div className="mx-auto mt-8 flex max-w-2xl flex-col items-center">
                    <Button
                        size="lg"
                        onClick={handleAnalyze}
                        disabled={!isHydrated || isExtractingCV || isExtractingJD || isAnalyzing}
                        className="min-w-52"
                    >
                        {isAnalyzing ? (
                            <>
                                <LoaderCircle className="size-4 animate-spin" />
                                Analyzing match...
                            </>
                        ) : (
                            <>
                                Analyze my match
                                <ArrowRight className="size-4" />
                            </>
                        )}
                    </Button>

                    <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                        <ShieldCheck className="size-3.5" />
                        Your data is only kept in this browser session.
                    </div>
                </div>
            </section>
        </AppShell>
    );
}