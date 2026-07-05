import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import type { Ticket } from "@/types/ticket.types";

const STATUS_LABEL: Record<Ticket["status"], string> = {
  open: "Open",
  in_progress: "In Progress",
  closed: "Closed",
};

const PRIORITY_VARIANT: Record<Ticket["priority"], "default" | "secondary" | "destructive"> = {
  low: "secondary",
  medium: "default",
  high: "destructive",
};

export function TicketCard({ ticket }: { ticket: Ticket }) {
  return (
    <Link
      href={`/tickets/${ticket.id}`}
      className="block rounded-lg border p-4 transition-colors hover:bg-accent"
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold">{ticket.title}</h3>
        <Badge variant={PRIORITY_VARIANT[ticket.priority]}>{ticket.priority}</Badge>
      </div>
      <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{ticket.description}</p>
      <Badge variant="outline" className="mt-3">
        {STATUS_LABEL[ticket.status]}
      </Badge>
    </Link>
  );
}
