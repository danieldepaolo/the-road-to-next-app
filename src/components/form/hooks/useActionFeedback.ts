import { useEffect, useRef } from "react";
import { ActionState } from "../utils/toActionState";

type UseActionFeedbackOptions = {
    onSuccess?: ({ actionState }: { actionState: ActionState }) => void
    onError?: ({ actionState }: { actionState: ActionState }) => void
}

export function useActionFeedback(actionState: ActionState, options: UseActionFeedbackOptions) {
    const prevTimestamp = useRef(actionState.timestamp);
    const outdated = prevTimestamp.current !== actionState.timestamp;

    useEffect(() => {
        if (!outdated) {
            return;
        }

        switch (actionState.status) {
            case 'SUCCESS':
                options.onSuccess?.({ actionState });
                break;
            case 'ERROR':
                options.onError?.({ actionState });
                break;
            default:
                console.log('Unknown status: ', actionState.status);
                break;
        }

        prevTimestamp.current = actionState.timestamp;
    }, [outdated, actionState, options]);
}