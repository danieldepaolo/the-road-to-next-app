"use server";

import { redirect } from "next/navigation";
import { deleteTicket } from "../queries/deleteTicket";
import { revalidatePath } from "next/cache";
import { setCookieByKey } from "@/actions/cookies";

export async function deleteTicketAction(id: string) {
    await deleteTicket(id);

    revalidatePath('/tickets');
    await setCookieByKey("toast", "Ticket deleted");
    redirect('/tickets');
}
