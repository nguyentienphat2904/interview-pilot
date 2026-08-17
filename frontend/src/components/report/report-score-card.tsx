import {
    Award,
} from "lucide-react";

import {
    Card,
    CardContent,
} from "@/components/ui/card";

import {
    getScoreDescription,
    getScoreLabel,
} from "@/lib/report/report-utils";

interface ReportScoreCardProps {
    score: number;
}

export function ReportScoreCard({
    score,
}: ReportScoreCardProps) {
    return (
        <Card className="overflow-hidden">
            <CardContent className="p-0">
                <div className="flex flex-col items-center justify-center px-6 py-10 text-center">
                    <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                        <Award className="size-7" />
                    </div>

                    <p className="mt-5 text-sm text-muted-foreground">
                        Overall interview score
                    </p>

                    <div className="mt-2 flex items-end gap-1">
                        <span className="text-6xl font-bold tracking-tight">
                            {score}
                        </span>

                        <span className="mb-2 text-xl text-muted-foreground">
                            /10
                        </span>
                    </div>

                    <p className="mt-3 text-lg font-semibold">
                        {getScoreLabel(score)}
                    </p>

                    <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
                        {getScoreDescription(score)}
                    </p>
                </div>
            </CardContent>
        </Card>
    );
}
