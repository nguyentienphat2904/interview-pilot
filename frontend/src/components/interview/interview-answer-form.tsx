"use client";

import {
    useEffect,
    useState,
} from "react";

import {
    ArrowRight,
    LoaderCircle,
    Send,
} from "lucide-react";

import {
    Button,
} from "@/components/ui/button";

import {
    Textarea,
} from "@/components/ui/textarea";


interface InterviewAnswerFormProps {
    initialValue: string;
    isLastQuestion: boolean;
    isSubmitting: boolean;
    disabled: boolean;
    onSubmit: (answer: string) => void | Promise<void>;
}


export function InterviewAnswerForm({
    initialValue,
    isLastQuestion,
    isSubmitting,
    disabled,
    onSubmit,
}: InterviewAnswerFormProps) {
    const [answer, setAnswer] = useState(initialValue);


    useEffect(() => {
        setAnswer(initialValue);
    }, [initialValue]);


    const handleSubmit = () => {
        const trimmedAnswer = answer.trim();
        if (trimmedAnswer.length === 0 || isSubmitting || disabled) {
            return;
        }

        onSubmit(trimmedAnswer);
    };
    const isDisabled = isSubmitting || disabled;

    return (
        <div>
            <div className="flex items-center justify-between">
                <div>
                    <p className="font-medium">
                        Your answer
                    </p>

                    <p className="mt-1 text-sm text-muted-foreground">
                        Answer naturally. AI will evaluate your response after submission.
                    </p>
                </div>

                <span className="text-xs text-muted-foreground">
                    {answer.length} characters
                </span>
            </div>

            <Textarea
                value={answer}
                onChange={(event) => setAnswer(event.target.value)}
                placeholder="Type your answer here..."
                disabled={isDisabled}
                className="mt-4 min-h-56 resize-y text-base leading-7"
            />


            <div className="mt-4 flex justify-end">
                <Button
                    size="lg"
                    disabled={isDisabled || answer.trim().length === 0}
                    onClick={handleSubmit}
                >
                    {isSubmitting ? (
                        <>
                            <LoaderCircle className="size-4 animate-spin" />
                            Evaluating...
                        </>
                    ) : isLastQuestion ? (
                        <>
                            Submit answer
                            <Send className="size-4" />
                        </>
                    ) : (
                        <>
                            Submit answer
                            <ArrowRight className="size-4" />
                        </>
                    )}
                </Button>
            </div>
        </div>
    );
}