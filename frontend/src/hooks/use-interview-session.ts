"use client";

import {
    useCallback,
    useEffect,
    useState,
} from "react";

import {
    clearSession,
    getSession,
    saveSession,
} from "@/lib/session/session-storage";

import {
    DEFAULT_SESSION,
} from "@/lib/session/session-defaults";

import type {
    InterviewSession,
} from "@/types/interview-session";

export function useInterviewSession() {
    const [session, setSession] = useState<InterviewSession>(DEFAULT_SESSION);
    const [isHydrated, setIsHydrated] = useState(false);

    useEffect(() => {
        setSession(getSession(),);
        setIsHydrated(true);
    }, []);

    const updateSession = useCallback((
        updater: | Partial<InterviewSession> | ((current: InterviewSession) => InterviewSession)
    ) => {
        setSession((current) => {
            const next =
                typeof updater === "function" ? updater(current) : {
                    ...current,
                    ...updater,
                };
            saveSession(next);
            return next;
        });
    }, []);

    const resetSession = useCallback(() => {
        clearSession();
        setSession(DEFAULT_SESSION);
    }, []);

    return {
        session,

        isHydrated,

        updateSession,

        resetSession,
    };
}