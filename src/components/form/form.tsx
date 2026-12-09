import { toast } from "sonner";
import { useActionFeedback } from "./hooks/useActionFeedback";
import { ActionState } from "./utils/toActionState";

type FormProps = {
    action: (payload: FormData) => void;
    actionState: ActionState;
    children: React.ReactNode;
}

const Form = ({ action, actionState, children }: FormProps) => {
    useActionFeedback(actionState, {
        onSuccess: ({ actionState }) => {
            if (actionState.message) {
                toast.success(actionState.message);
            }
        },
        onError: ({ actionState }) => {
            if (actionState.message) {
                toast.error(actionState.message);
            }
        }
    });

    return (
        <form action={action}>
            {children}
        </form>
    )
}

export { Form };
