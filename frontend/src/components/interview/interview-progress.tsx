interface InterviewProgressProps {
    current: number;

    total: number;
}

export function InterviewProgress({
    current,
    total,
}: InterviewProgressProps) {
    const percentage =
        total > 0
            ? (
                current /
                total
            ) *
            100
            : 0;

    return (
        <div>
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm font-medium">
                        Interview progress
                    </p>

                    <p className="mt-1 text-xs text-muted-foreground">
                        Question {current} of{" "}
                        {total}
                    </p>
                </div>

                <span className="text-sm font-semibold">
                    {Math.round(
                        percentage,
                    )}
                    %
                </span>
            </div>

            <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
                <div
                    className="h-full rounded-full bg-primary transition-all duration-500"
                    style={{
                        width: `${percentage}%`,
                    }}
                />
            </div>
        </div>
    );
}