"use client";

import {
    BriefcaseBusiness,
    LoaderCircle,
} from "lucide-react";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import {
    Textarea,
} from "@/components/ui/textarea";

interface JobDescriptionCardProps {
    value: string;
    error?: string;
    isExtracting: boolean;
    onChange: (value: string) => void;
}

export function JobDescriptionCard({
    value,
    error,
    isExtracting,
    onChange,
}: JobDescriptionCardProps) {
    return (
        <Card className="h-full">
            <CardHeader>
                <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <BriefcaseBusiness className="size-5" />
                    </div>

                    <div>
                        <CardTitle>
                            Job Description
                        </CardTitle>

                        <CardDescription>
                            Paste the job posting below.
                        </CardDescription>
                    </div>
                </div>
            </CardHeader>

            <CardContent>
                <Textarea
                    value={value}
                    onChange={(event) =>
                        onChange(event.target.value)
                    }
                    disabled={isExtracting}
                    placeholder="Paste the job description here..."
                    className="min-h-64 resize-none"
                    aria-invalid={Boolean(error)}
                />

                <div className="mt-3 flex items-center justify-between gap-4">
                    <p
                        className={
                            error
                                ? "text-sm text-destructive"
                                : "text-xs text-muted-foreground"
                        }
                    >
                        {isExtracting
                            ? "Extracting job requirements..."
                            : error ??
                            "Include responsibilities, requirements, and preferred skills."}
                    </p>

                    <span className="shrink-0 text-xs text-muted-foreground">
                        {value.length.toLocaleString()} characters
                    </span>
                </div>
            </CardContent>
        </Card>
    );
}