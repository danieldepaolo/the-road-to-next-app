import { ActionState } from "./utils/toActionState";

export function FieldError({ actionState, name }: { actionState: ActionState, name: string }) {
    return (
        <span className="text-red-500 text-xs">{actionState.fieldErrors?.[name]?.[0]}</span>
    );
}