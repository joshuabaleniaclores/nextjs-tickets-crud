"use client";

import { useParams, useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { useTicket } from "@/hooks/useTickets";
import { UpdateTicketDialog } from "@/components/tickets/update-ticket-dialog";
import { DeleteTicketButton } from "@/components/tickets/delete-ticket-button";

export default function TicketDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = Number(params.id);

  const { data: ticket, isPending, isError, error } = useTicket(id);

  if (isPending) {
    return <main className="mx-auto max-w-2xl p-6">Loading…</main>;
  }

  if (isError) {
    return (
      <main className="mx-auto max-w-2xl p-6">
        <p role="alert" className="text-sm text-destructive">
          {error.message}
        </p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-2xl space-y-4 p-6">
      <div className="flex items-start justify-between gap-4">
        <h1 className="text-2xl font-bold">{ticket.title}</h1>
        <div className="flex gap-2">
          <Badge>{ticket.status}</Badge>
          <Badge variant="secondary">{ticket.priority}</Badge>
        </div>
      </div>
      <p className="text-muted-foreground">{ticket.description}</p>
      <div className="flex gap-2">
        <UpdateTicketDialog ticket={ticket} />
        <DeleteTicketButton id={ticket.id} onDeleted={() => router.push("/tickets")} />
      </div>
    </main>
  );
}
