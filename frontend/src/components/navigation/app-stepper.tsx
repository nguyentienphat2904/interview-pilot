"use client";

import {
    Check,
} from "lucide-react";

import {
    cn,
} from "@/lib/utils";
import { AppStep } from "@/types/interview-session";

interface Step {
    id: AppStep;
    label: string;
}

const STEPS: Step[] = [
    {
        id: "ANALYSIS",
        label: "Analysis",
    },
    {
        id: "SETUP",
        label: "Setup",
    },
    {
        id: "INTERVIEW",
        label: "Interview",
    },
    {
        id: "REPORT",
        label: "Report",
    },
];

interface AppStepperProps {
    currentStep: AppStep;
}

export function AppStepper({ currentStep }: AppStepperProps) {
    const currentIndex = STEPS.findIndex((step) => step.id === currentStep);

    return (
        <nav
            aria-label="Application progress"
            className="w-full"
        >
            <ol className="flex items-center">
                {STEPS.map(
                    (step, index) => {
                        const isCompleted = index < currentIndex;
                        const isCurrent = index === currentIndex;
                        return (
                            <li
                                key={step.id}
                                className={`flex items-center ${index === STEPS.length - 1 ? "flex-none" : "flex-1"
                                    }`}
                            >
                                <div className="flex flex-col items-center gap-2">
                                    <div
                                        className={cn(
                                            "flex size-9 items-center justify-center rounded-full border text-sm font-semibold transition-colors",
                                            isCompleted && "border-primary bg-primary text-primary-foreground",
                                            isCurrent && "border-primary bg-primary/10 text-primary",
                                            !isCompleted && !isCurrent && "border-border bg-background text-muted-foreground",
                                        )}
                                    >
                                        {isCompleted ? (<Check className="size-4" />) : (index + 1)}
                                    </div>

                                    <span
                                        className={cn(
                                            "hidden text-xs font-medium sm:block",
                                            isCurrent
                                                ? "text-foreground"
                                                : "text-muted-foreground",
                                        )}
                                    >
                                        {step.label}
                                    </span>
                                </div>

                                {index < STEPS.length - 1 && (
                                    <div
                                        className={cn(
                                            "mx-3 mb-5 h-px flex-1 sm:mb-6",
                                            isCompleted ? "bg-primary" : "bg-border",
                                        )}
                                    />
                                )}
                            </li>
                        );
                    },
                )}
            </ol>
        </nav>
    );
}