"use client";

import {
    useRef,
} from "react";

import {
    FileText,
    FileUser,
    LoaderCircle,
    Upload,
    X,
} from "lucide-react";

import {
    Button,
} from "@/components/ui/button";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import {
    cn,
} from "@/lib/utils";

interface CVUploadCardProps {
    file: File | null;
    error?: string;
    isExtracting: boolean;
    onFileChange: (file: File | null) => void;
}

export function CVUploadCard({
    file,
    error,
    isExtracting,
    onFileChange,
}: CVUploadCardProps) {
    const inputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = event.target.files?.[0];
        if (selectedFile) {
            onFileChange(selectedFile);
        }
    };

    const handleRemove = () => {
        onFileChange(null);

        if (inputRef.current) {
            inputRef.current.value = "";
        }
    };

    return (
        <Card className="h-full">
            <CardHeader>
                <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <FileUser className="size-5" />
                    </div>
                    <div>
                        <CardTitle>
                            Upload your CV
                        </CardTitle>

                        <CardDescription>
                            Upload a PDF resume to
                            personalize your interview.
                        </CardDescription>
                    </div>
                </div>
            </CardHeader>

            <CardContent>
                <input
                    ref={inputRef}
                    type="file"
                    accept=".pdf,application/pdf"
                    className="hidden"
                    onChange={handleFileChange}
                />

                {!file ? (
                    <button
                        type="button"
                        onClick={() => inputRef.current?.click()}
                        className={cn(
                            "flex min-h-64 w-full flex-col items-center justify-center rounded-xl border border-dashed px-6 transition-colors",
                            "hover:border-primary hover:bg-primary/5",
                            error ? "border-destructive" : "border-border",
                        )}
                    >
                        <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                            <Upload className="size-5" />
                        </div>

                        <p className="mt-4 font-medium">
                            Drop your CV here
                        </p>

                        <p className="mt-1 text-sm text-muted-foreground">
                            or click to browse
                        </p>

                        <p className="mt-4 text-xs text-muted-foreground">
                            PDF only · Maximum 10 MB
                        </p>
                    </button>
                ) : (
                    <div className="flex min-h-64 flex-col justify-center rounded-xl border bg-muted/30 p-5">
                        <div className="flex items-center gap-4">
                            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
                                <FileText className="size-5" />
                            </div>

                            <div className="min-w-0 flex-1">
                                <p className="truncate font-medium">
                                    {file.name}
                                </p>

                                <p className="mt-1 text-sm text-muted-foreground">
                                    {formatFileSize(
                                        file.size,
                                    )}
                                </p>
                            </div>

                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                onClick={handleRemove}
                                aria-label="Remove CV"
                            >
                                <X className="size-4" />
                            </Button>
                        </div>

                        <div className="mt-6 rounded-lg border bg-background p-4">
                            {isExtracting ? (
                                <div className="flex items-center gap-3">
                                    <LoaderCircle className="size-4 animate-spin text-primary" />

                                    <div>
                                        <p className="text-sm font-medium">
                                            Extracting your CV...
                                        </p>

                                        <p className="mt-1 text-xs text-muted-foreground">
                                            AI is analyzing your resume.
                                        </p>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
                                        CV ready for analysis
                                    </p>

                                    <p className="mt-1 text-xs text-muted-foreground">
                                        Your file will only be
                                        processed for this
                                        interview session.
                                    </p>
                                </>
                            )}
                        </div>
                    </div>
                )}

                {error && (
                    <p className="mt-2 text-sm text-destructive">
                        {error}
                    </p>
                )}
            </CardContent>
        </Card>
    );
}

function formatFileSize(
    bytes: number,
) {
    const megabytes = bytes / 1024 / 1024;

    return `${megabytes.toFixed(2)} MB`;
}