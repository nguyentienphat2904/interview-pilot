import type {
    ReactNode,
} from "react";

import {
    Check,
} from "lucide-react";

import {
    cn,
} from "@/lib/utils";

interface SetupOptionCardProps {
    title: string;

    description: string;

    icon: ReactNode;

    selected: boolean;

    onClick: () => void;
}

export function SetupOptionCard({
    title,
    description,
    icon,
    selected,
    onClick,
}: SetupOptionCardProps) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={cn(
                "relative flex w-full items-start gap-4 rounded-xl border p-4 text-left transition-all",
                "hover:border-primary/50 hover:bg-primary/3",
                selected
                    ? "border-primary bg-primary/5 ring-1 ring-primary"
                    : "bg-card",
            )}
        >
            <div
                className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-lg",

                    selected
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground",
                )}
            >
                {icon}
            </div>

            <div className="min-w-0">
                <p className="font-semibold">
                    {title}
                </p>

                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    {description}
                </p>
            </div>

            {selected && (
                <div className="absolute right-3 top-3 flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="size-3" />
                </div>
            )}
        </button>
    );
}