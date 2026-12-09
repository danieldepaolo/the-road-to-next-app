import { LucideLoaderCircle } from "lucide-react";
import { useFormStatus } from "react-dom";
import { Button } from "../ui/button";

export function SubmitButton({ label }: { label: string }) {
    const { pending } = useFormStatus();

    return (
        <Button type="submit" className="mt-4 w-full" disabled={pending}>
            {pending && <LucideLoaderCircle className="mr-2 h-4 w-4 animate-spin" />}
            {label}
        </Button>
    );
}