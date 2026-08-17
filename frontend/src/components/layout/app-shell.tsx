import type {
    ReactNode,
} from "react";

import {
    AppStepper,
} from "@/components/navigation/app-stepper";

import {
    AppHeader,
} from "./app-header";

import {
    PageContainer,
} from "./page-container";
import { AppStep } from "@/types/interview-session";

interface AppShellProps {
    children: ReactNode;

    currentStep: AppStep;
}

export function AppShell({
    children,
    currentStep,
}: AppShellProps) {
    return (
        <div className="flex min-h-screen flex-col bg-muted/30">
            <AppHeader />

            <main className="flex-1">
                <PageContainer>
                    <div className="py-8 sm:py-10">
                        <AppStepper
                            currentStep={
                                currentStep
                            }
                        />
                    </div>

                    {children}
                </PageContainer>
            </main>
        </div>
    );
}