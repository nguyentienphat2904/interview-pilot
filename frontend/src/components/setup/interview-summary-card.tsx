import {
    BriefcaseBusiness,
    CheckCircle2,
    CircleAlert,
} from "lucide-react";

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import type {
    InterviewSession,
} from "@/types/interview-session";

interface InterviewSummaryCardProps {
    session: InterviewSession;
}

export function InterviewSummaryCard({
    session,
}: InterviewSummaryCardProps) {
    const {
        candidateProfile,
        jobDescription,
        matchReport,
    } = session;

    if (!candidateProfile || !jobDescription || !matchReport) {
        return null;
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-base">
                    Interview profile
                </CardTitle>
            </CardHeader>

            <CardContent className="space-y-6">
                <div className="flex items-start gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <BriefcaseBusiness className="size-5" />
                    </div>

                    <div>
                        <p className="font-medium">
                            {jobDescription.position}
                        </p>

                        <p className="mt-1 text-sm text-muted-foreground">
                            {candidateProfile.summary}
                        </p>
                    </div>
                </div>

                <div className="rounded-xl border bg-muted/30 p-4">
                    <div className="flex items-end justify-between">
                        <div>
                            <p className="text-sm text-muted-foreground">
                                CV–JD match
                            </p>

                            <p className="mt-1 text-3xl font-bold">
                                {matchReport.overallScore}%
                            </p>
                        </div>

                        <p className="text-xs text-muted-foreground">
                            Based on your profile
                        </p>
                    </div>

                    <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted">
                        <div
                            className="h-full rounded-full bg-primary transition-all"
                            style={{ width: `${matchReport.overallScore}%` }}
                        />
                    </div>
                </div>

                <div>
                    <div className="flex items-center gap-2">
                        <CheckCircle2 className="size-4 text-emerald-600" />

                        <p className="text-sm font-medium">
                            Strong matches
                        </p>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2">
                        {matchReport.strongMatches.map(
                            (skill) => (
                                <span
                                    key={skill}
                                    className="rounded-md bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400"
                                >
                                    {skill}
                                </span>
                            ),
                        )}
                    </div>
                </div>

                {matchReport.notDemonstrated.length >
                    0 && (
                        <div>
                            <div className="flex items-center gap-2">
                                <CircleAlert className="size-4 text-amber-600" />

                                <p className="text-sm font-medium">
                                    Areas to
                                    practice
                                </p>
                            </div>

                            <div className="mt-3 flex flex-wrap gap-2">
                                {matchReport.notDemonstrated.map((skill,) => (
                                    <span
                                        key={skill}
                                        className="rounded-md bg-amber-500/10 px-2.5 py-1 text-xs font-medium dark:text-amber-400 text-amber-700 "
                                    >
                                        {skill}
                                    </span>
                                ),
                                )}
                            </div>
                        </div>
                    )}
            </CardContent>
        </Card>
    );
}