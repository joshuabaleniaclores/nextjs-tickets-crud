import { TicketCardSkeleton } from "@/components/tickets/ticket-card-skeleton";

export default function TicketsLoading() {
  return (
    <main className="mx-auto max-w-3xl space-y-6 p-6">
      <div className="h-8 w-32 animate-pulse rounded bg-muted" />
      <div className="space-y-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <TicketCardSkeleton key={i} />
        ))}
      </div>
    </main>
  );
}
