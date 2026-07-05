"use client";

import { useState } from "react";
import { useTickets } from "@/hooks/useTickets";
import { useTicketFiltersStore } from "@/store/ticket-filters.store";
import { TicketCard } from "@/components/tickets/ticket-card";
import { TicketCardSkeleton } from "@/components/tickets/ticket-card-skeleton";
import { AddTicketDialog } from "@/components/tickets/add-ticket-dialog";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getPageNumbers } from "@/utils/pagination";

const LIMIT = 10;

export default function TicketsPage() {
  const [page, setPage] = useState(1);
  const { status, priority, setStatus, setPriority } = useTicketFiltersStore();

  const { data, isPending, isError, error } = useTickets({
    limit: LIMIT,
    skip: (page - 1) * LIMIT,
    status: status === "all" ? undefined : status,
    priority: priority === "all" ? undefined : priority,
  });

  const totalPages = data ? Math.max(1, Math.ceil(data.total / LIMIT)) : 1;

  return (
    <main className="mx-auto max-w-3xl space-y-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Tickets</h1>
        <AddTicketDialog />
      </div>

      <div className="flex gap-4">
        <Select
          value={status}
          onValueChange={(value) => {
            setStatus(value as typeof status);
            setPage(1);
          }}
        >
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            <SelectItem value="open">Open</SelectItem>
            <SelectItem value="in_progress">In Progress</SelectItem>
            <SelectItem value="closed">Closed</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={priority}
          onValueChange={(value) => {
            setPriority(value as typeof priority);
            setPage(1);
          }}
        >
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Priority" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All priorities</SelectItem>
            <SelectItem value="low">Low</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="high">High</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {isError && (
        <p role="alert" className="text-sm text-destructive">
          {error.message}
        </p>
      )}

      <div className="space-y-3">
        {isPending
          ? Array.from({ length: 3 }).map((_, i) => <TicketCardSkeleton key={i} />)
          : data?.tickets.map((ticket) => <TicketCard key={ticket.id} ticket={ticket} />)}
      </div>

      {!isPending && data && data.tickets.length === 0 && (
        <p className="text-sm text-muted-foreground">No tickets found.</p>
      )}

      {totalPages > 1 && (
        <div className="flex items-center gap-2">
          {getPageNumbers(page, totalPages).map((entry, i) =>
            entry === "ellipsis" ? (
              <span key={`ellipsis-${i}`} className="px-2">
                …
              </span>
            ) : (
              <Button
                key={entry}
                variant={entry === page ? "default" : "outline"}
                size="sm"
                onClick={() => setPage(entry)}
              >
                {entry}
              </Button>
            ),
          )}
        </div>
      )}
    </main>
  );
}
