"use server";

import { z } from 'zod';
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { ActionState, errorToActionState, toActionState } from '@/components/form/utils/toActionState';
import { setCookieByKey } from '@/actions/cookies';
import { toCent } from '@/utils/currency';

const ticketSchema = z.object({
    title: z.string().min(1).max(191),
    content: z.string().min(1).max(1024),
    deadline: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Is required"),
    bounty: z.coerce.number().positive()
});

export async function upsertTicketAction(_actionState: ActionState, formData: FormData) {
    const existingId = formData.get('id') as string;

    try {
        const data = ticketSchema.parse({
            title: formData.get('title'),
            content: formData.get('content'),
            deadline: formData.get('deadline'),
            bounty: formData.get('bounty'),
        });

        const dbData = {
            ...data,
            bounty: toCent(data.bounty)
        }

        await prisma.ticket.upsert({
            where: {
                id: existingId
            },
            update: dbData,
            create: dbData
        });
    } catch (error) {
        return errorToActionState(error, formData);
    }

    revalidatePath(`/tickets`);

    if (existingId) {
        await setCookieByKey("toast", "Ticket updated");
        redirect(`/tickets/${existingId}`);
    }

    return toActionState("SUCCESS", "Ticket created successfully");
}