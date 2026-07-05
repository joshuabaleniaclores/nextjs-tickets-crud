"use client";

import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDeleteTicket } from "@/hooks/useTickets";

interface DeleteTicketButtonProps {
  id: number;
  onDeleted?: () => void;
}

export function DeleteTicketButton({ id, onDeleted }: DeleteTicketButtonProps) {
  const deleteTicket = useDeleteTicket();

  const handleDelete = () => {
    deleteTicket.mutate(id, { onSuccess: onDeleted });
  };

  return (
    <Button
      variant="destructive"
      onClick={handleDelete}
      disabled={deleteTicket.isPending}
      aria-busy={deleteTicket.isPending}
    >
      <Trash2 className="mr-2 h-4 w-4" />
      Delete
    </Button>
  );
}
