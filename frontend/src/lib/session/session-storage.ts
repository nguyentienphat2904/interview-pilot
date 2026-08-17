import type {
    InterviewSession,
} from "@/types/interview-session";

import {
    DEFAULT_SESSION,
} from "./session-defaults";

const STORAGE_KEY = "interview-pilot-session";

export function getSession(): InterviewSession {
    if (typeof window === "undefined") {
        return DEFAULT_SESSION;
    }

    const value = window.sessionStorage.getItem(STORAGE_KEY);

    if (!value) {
        return DEFAULT_SESSION;
    }

    try {
        return JSON.parse(value) as InterviewSession;
    } catch {
        return DEFAULT_SESSION;
    }
}

export function saveSession(session: InterviewSession): void {
    if (typeof window === "undefined") {
        return;
    }

    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session));
}

export function clearSession(): void {
    if (typeof window === "undefined") {
        return;
    }

    window.sessionStorage.removeItem(STORAGE_KEY);
}