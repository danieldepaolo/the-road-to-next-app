"use client";

import { toast } from "sonner";
import { FieldGroup, Field, FieldLabel, FieldDescription } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Ticket } from "@/generated/prisma/client";
import { upsertTicketAction } from "./actions/upsertTicketAction";
import { SubmitButton } from "@/components/form/SubmitButton";
import { useActionState } from "react";
import { EMPTY_ACTION_STATE } from "@/components/form/utils/toActionState";
import { FieldError } from "@/components/form/FieldError";
import { useActionFeedback } from "@/components/form/hooks/useActionFeedback";
import { Form } from "@/components/form/form";
import { fromCent } from "@/utils/currency";
import { DatePicker } from "@/components/DatePicker";

export function TicketUpsertForm({ ticket }: { ticket?: Ticket }) {
    const [actionState, formAction] = useActionState(upsertTicketAction, EMPTY_ACTION_STATE);

    const defaultTitle = (actionState.payload?.get('title') as string) ?? ticket?.title;
    const defaultContent = (actionState.payload?.get('content') as string) ?? ticket?.content;
    const defaultDeadline = (actionState.payload?.get('deadline') as string) ?? ticket?.deadline;
    const defaultBounty = () => {
        const stateVal = (actionState.payload?.get('bounty') as string);

        if (!stateVal) {
            return ticket?.bounty ? fromCent(ticket?.bounty) : "";
        }

        return stateVal;
    }

    return (
        <Form action={formAction} actionState={actionState}>
            <Input hidden defaultValue={ticket?.id || ""} type="text" name="id" id="id" />

            <FieldGroup>
                <Field>
                    <FieldLabel htmlFor="title">Title</FieldLabel>
                    <Input defaultValue={defaultTitle} type="text" name="title" id="title" />
                    <FieldDescription>The title of your ticket</FieldDescription>
                    <FieldError actionState={actionState} name="title" />
                </Field>
                <Field>
                    <FieldLabel htmlFor="content">Content</FieldLabel>
                    <Textarea defaultValue={defaultContent} id="content" name="content"></Textarea>
                    <FieldError actionState={actionState} name="content" />
                </Field>
                <div className="flex space-between gap-4">
                    <Field>
                        <FieldLabel htmlFor="deadline">Deadline</FieldLabel>
                        <DatePicker
                            id="deadline"
                            name="deadline"
                            defaultValue={defaultDeadline}
                        />
                        {/* <Input defaultValue={defaultDeadline} type="date" name="deadline" id="deadline" /> */}
                        <FieldDescription>The deadline of your ticket</FieldDescription>
                        <FieldError actionState={actionState} name="deadline" />
                    </Field>
                    <Field>
                        <FieldLabel htmlFor="bounty">Bounty ($)</FieldLabel>
                        <Input defaultValue={defaultBounty()} type="text" name="bounty" id="bounty" />
                        <FieldDescription>The bounty of your ticket</FieldDescription>
                        <FieldError actionState={actionState} name="bounty" />
                    </Field>
                </div>
            </FieldGroup>

            <SubmitButton label={ticket ? "Update" : "Create"} />
        </Form>
    );
}