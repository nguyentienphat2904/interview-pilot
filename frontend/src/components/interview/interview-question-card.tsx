import {
    BrainCircuit,
    MessageSquareText,
} from "lucide-react";

import {
    Badge,
} from "@/components/ui/badge";

import {
    Card,
    CardContent,
} from "@/components/ui/card";

import type {
    InterviewQuestion,
} from "@/types/interview-session";

interface InterviewQuestionCardProps {
    question:
    InterviewQuestion;
}

export function InterviewQuestionCard({
    question,
}: InterviewQuestionCardProps) {

    return (
        <Card className="overflow-hidden">
            <CardContent className="p-0">
                <div className="border-b bg-muted/30 px-6 py-4">
                    <div className="flex items-center gap-3">
                        <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <BrainCircuit className="size-5" />
                        </div>

                        <div className="flex flex-wrap gap-2">
                            <Badge
                                variant="outline"
                                className="border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-400"
                            >
                                {question.category}
                            </Badge>

                            <Badge
                                variant="outline"
                                className={
                                    question.difficulty === "EASY"
                                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                                        : question.difficulty === "MEDIUM"
                                            ? "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400"
                                            : "border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-400"
                                }
                            >
                                {question.difficulty}
                            </Badge>
                        </div>
                    </div>
                </div>

                <div className="p-6 sm:p-8">
                    <p className="text-xl font-semibold leading-8 tracking-tight sm:text-2xl">
                        {question.content}
                    </p>
                </div>
            </CardContent>
        </Card>
    );
}