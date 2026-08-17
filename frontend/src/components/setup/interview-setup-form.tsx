"use client";

import {
    useState,
} from "react";

import {
    ArrowRight,
    BrainCircuit,
    Code2,
    LoaderCircle,
    MessageSquareText,
} from "lucide-react";

import {
    Button,
} from "@/components/ui/button";

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import {
    Label,
} from "@/components/ui/label";

import {
    SetupOptionCard,
} from "./setup-option-card";

import type {
    InterviewConfig,
    InterviewDifficulty,
    InterviewDistribution,
    InterviewLanguage,
    InterviewType,
} from "@/types/interview-session";

interface InterviewSetupFormProps {
    initialConfig: InterviewConfig | null;
    isStarting: boolean;
    onStart: (config: InterviewConfig) => void;
}

const DIFFICULTIES: {
    value: InterviewDifficulty;
    label: string;
    description: string;
}[] = [
        {
            value: "EASY",
            label: "Easy",
            description: "Foundational",
        },
        {
            value: "MEDIUM",
            label: "Medium",
            description: "Realistic",
        },
        {
            value: "HARD",
            label: "Hard",
            description: "Challenging",
        },
    ];

const QUESTION_COUNTS = [1, 2, 3, 5, 8];

export function InterviewSetupForm({
    initialConfig,
    isStarting,
    onStart,
}: InterviewSetupFormProps) {
    const [type, setType] = useState<InterviewType>(initialConfig?.type ?? "MIXED");
    const [language, setLanguage] = useState<InterviewLanguage>(initialConfig?.language ?? "VI");
    const [distributions, setDistributions] = useState<InterviewDistribution[]>(initialConfig?.distributions ?? []);

    const toggleDifficulty = (difficulty: InterviewDifficulty) => {
        setDistributions((current) => {
            const exists = current.some(
                (item) => item.difficulty === difficulty,
            );

            if (exists) {
                return current.filter(
                    (item) => item.difficulty !== difficulty,
                );
            }

            return [
                ...current,
                {
                    difficulty,
                    questionCount: 1,
                },
            ];
        });
    };

    const updateQuestionCount = (
        difficulty: InterviewDifficulty,
        questionCount: number,
    ) => {
        setDistributions((current) =>
            current.map((item) =>
                item.difficulty === difficulty
                    ? {
                        ...item,
                        questionCount,
                    }
                    : item,
            ),
        );
    };

    const totalQuestions = distributions.reduce(
        (total, item) => total + item.questionCount, 0,
    );

    const handleStart = () => {
        if (distributions.length === 0) {
            return;
        }

        onStart({
            type,
            language,
            distributions,
        });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>
                    Configure your interview
                </CardTitle>
            </CardHeader>

            <CardContent className="space-y-8">
                {/* Interview type */}
                <section>
                    <div>
                        <p className="font-medium">
                            Interview type
                        </p>

                        <p className="mt-1 text-sm text-muted-foreground">
                            Choose what you want to practice.
                        </p>
                    </div>

                    <div className="mt-4 grid gap-3">
                        <SetupOptionCard
                            title="Technical"
                            description="Focus on technologies, architecture, and problem-solving."
                            icon={<Code2 className="size-5" />}
                            selected={type === "TECHNICAL"}
                            onClick={() => setType("TECHNICAL")}
                        />

                        <SetupOptionCard
                            title="Behavioral"
                            description="Practice communication, teamwork, and experience-based questions."
                            icon={<MessageSquareText className="size-5" />}
                            selected={type === "BEHAVIORAL"}
                            onClick={() => setType("BEHAVIORAL")}
                        />

                        <SetupOptionCard
                            title="Mixed"
                            description="Combine technical and behavioral questions."
                            icon={<BrainCircuit className="size-5" />}
                            selected={type === "MIXED"}
                            onClick={() => setType("MIXED")}
                        />
                    </div>
                </section>

                {/* Difficulty */}
                <section>
                    <div>
                        <p className="font-medium">
                            Difficulty
                        </p>

                        <p className="mt-1 text-sm text-muted-foreground">
                            Select one or more difficulty levels.
                        </p>
                    </div>

                    <div className="mt-4 grid gap-3">
                        {DIFFICULTIES.map(
                            (difficulty) => {
                                const selected = distributions.some(
                                    (item) => item.difficulty === difficulty.value,
                                );

                                const distribution = distributions.find(
                                    (item) => item.difficulty === difficulty.value,
                                );

                                return (
                                    <div key={difficulty.value} className="rounded-xl border p-4">
                                        <div className="flex items-center justify-between gap-4">
                                            <Label
                                                htmlFor={`difficulty-${difficulty.value}`}
                                                className="flex cursor-pointer items-center gap-3"
                                            >
                                                <input
                                                    id={`difficulty-${difficulty.value}`}
                                                    type="checkbox"
                                                    checked={selected}
                                                    onChange={() => toggleDifficulty(difficulty.value)}
                                                    className="size-4 accent-primary"
                                                />

                                                <span>
                                                    <span className="block font-medium">
                                                        {difficulty.label}
                                                    </span>

                                                    <span className="mt-1 block text-xs text-muted-foreground">
                                                        {difficulty.description}
                                                    </span>
                                                </span>
                                            </Label>

                                            {selected && (
                                                <span className="text-xs text-muted-foreground">
                                                    questions
                                                </span>
                                            )}
                                        </div>

                                        {selected && (
                                            <div className="mt-4 grid grid-cols-5 gap-2">
                                                {QUESTION_COUNTS.map(
                                                    (count) => (
                                                        <Button
                                                            key={count}
                                                            type="button"
                                                            size="sm"
                                                            variant={distribution?.questionCount === count ? "default" : "outline"
                                                            }
                                                            onClick={() => updateQuestionCount(difficulty.value, count)}
                                                        >
                                                            {count}
                                                        </Button>
                                                    ),
                                                )}
                                            </div>
                                        )}
                                    </div>
                                );
                            },
                        )}
                    </div>
                </section>

                {/* Language */}
                <section>
                    <p className="font-medium">
                        Interview language
                    </p>

                    <div className="mt-4 grid grid-cols-2 gap-3">
                        <Button
                            type="button"
                            variant={language === "EN" ? "default" : "outline"}
                            onClick={() => setLanguage("EN")}
                        >
                            English
                        </Button>

                        <Button
                            type="button"
                            variant={language === "VI" ? "default" : "outline"}
                            onClick={() => setLanguage("VI")}
                        >
                            Tiếng Việt
                        </Button>
                    </div>
                </section>

                {/* Summary */}
                <div className="rounded-xl border bg-muted/30 p-4">
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                            Total questions
                        </span>

                        <span className="font-semibold">
                            {totalQuestions}
                        </span>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                            Difficulty levels
                        </span>

                        <span className="font-semibold">
                            {distributions.length}
                        </span>
                    </div>
                </div>

                {/* Start */}
                <Button
                    size="lg"
                    className="w-full"
                    disabled={isStarting || distributions.length === 0 || totalQuestions === 0}
                    onClick={handleStart}
                >
                    {isStarting ? (
                        <>
                            <LoaderCircle className="size-4 animate-spin" />
                            Preparing interview...
                        </>
                    ) : (
                        <>
                            Start interview
                            <ArrowRight className="size-4" />
                        </>
                    )}
                </Button>
            </CardContent>
        </Card>
    );
}