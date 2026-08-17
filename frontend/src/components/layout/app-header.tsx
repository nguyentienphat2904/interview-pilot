"use client";

import Link from "next/link";

import {
    BrainCircuit,
} from "lucide-react";

import {
    ThemeToggle,
} from "@/components/theme/theme-toggle";

import {
    PageContainer,
} from "./page-container";

export function AppHeader() {
    return (
        <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-xl">
            <PageContainer>
                <div className="flex h-16 items-center justify-between">
                    <Link
                        href="/"
                        className="flex items-center gap-3"
                    >
                        <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                            <BrainCircuit className="size-5" />
                        </div>

                        <div>
                            <p className="font-semibold tracking-tight">
                                InterviewPilot
                            </p>

                            <p className="text-xs text-muted-foreground">
                                AI Mock Interview
                            </p>
                        </div>
                    </Link>

                    <ThemeToggle />
                </div>
            </PageContainer>
        </header>
    );
}