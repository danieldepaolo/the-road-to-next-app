import { flattenError, ZodError } from "zod";

export type ActionStatus = 'SUCCESS' | 'ERROR' | 'IDLE';

export type ActionState = {
    status?: ActionStatus;
    message: string;
    fieldErrors: Record<string, string[]> | undefined;
    payload?: FormData;
    timestamp: number;
};

export const EMPTY_ACTION_STATE: ActionState = { message: "", fieldErrors: {}, timestamp: Date.now() };

export function errorToActionState(error: unknown, payload: FormData): ActionState {
    if (error instanceof ZodError) {
        console.log(flattenError(error));
        return {
            status: 'ERROR',
            message: "",
            fieldErrors: flattenError(error).fieldErrors,
            payload,
            timestamp: Date.now()
        };
    } else if (error instanceof Error) {
        return {
            status: 'ERROR',
            message: "Error: " + error.message,
            fieldErrors: {},
            payload,
            timestamp: Date.now()
        };
    } else {
        return {
            status: 'ERROR',
            message: "An unknown error occurred.",
            fieldErrors: {},
            payload,
            timestamp: Date.now()
        };
    }
}

export function toActionState(status: ActionStatus, message: string): ActionState {
    return { status, message, fieldErrors: {}, timestamp: Date.now() };
}