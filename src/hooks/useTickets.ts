"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  getTickets,
  getTicketById,
  addTicket,
  updateTicket,
  deleteTicket,
} from "@/services/ticket.service";
import { extractApiError } from "@/utils/api-error";
import type { ApiError } from "@/types/api.types";
import type { GetTicketsParams, Ticket, TicketListResponse } from "@/types/ticket.types";
import type { AddTicketFormValues, UpdateTicketFormValues } from "@/schemas/ticket.schema";

export const TICKET_KEYS = {
  all: ["tickets"] as const,
  list: (params: GetTicketsParams) => [...TICKET_KEYS.all, "list", params] as const,
  detail: (id: number) => [...TICKET_KEYS.all, "detail", id] as const,
};

export function useTickets(params: GetTicketsParams = {}) {
  return useQuery<TicketListResponse, ApiError>({
    queryKey: TICKET_KEYS.list(params),
    queryFn: async () => {
      try {
        return await getTickets(params);
      } catch (error) {
        throw extractApiError(error);
      }
    },
  });
}

export function useTicket(id: number) {
  return useQuery<Ticket, ApiError>({
    queryKey: TICKET_KEYS.detail(id),
    queryFn: async () => {
      try {
        return await getTicketById(id);
      } catch (error) {
        throw extractApiError(error);
      }
    },
    enabled: Number.isFinite(id),
  });
}

export function useAddTicket() {
  const queryClient = useQueryClient();

  return useMutation<Ticket, ApiError, AddTicketFormValues>({
    mutationFn: async (payload) => {
      try {
        return await addTicket(payload);
      } catch (error) {
        throw extractApiError(error);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TICKET_KEYS.all });
      toast.success("Ticket created");
    },
    onError: (error) => {
      toast.error(error.message || "Failed to create ticket");
    },
  });
}

export function useUpdateTicket(id: number) {
  const queryClient = useQueryClient();

  return useMutation<Ticket, ApiError, UpdateTicketFormValues>({
    mutationFn: async (payload) => {
      try {
        return await updateTicket(id, payload);
      } catch (error) {
        throw extractApiError(error);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TICKET_KEYS.all });
      toast.success("Ticket updated");
    },
    onError: (error) => {
      toast.error(error.message || "Failed to update ticket");
    },
  });
}

export function useDeleteTicket() {
  const queryClient = useQueryClient();

  return useMutation<{ message: string }, ApiError, number>({
    mutationFn: async (id) => {
      try {
        return await deleteTicket(id);
      } catch (error) {
        throw extractApiError(error);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TICKET_KEYS.all });
      toast.success("Ticket deleted");
    },
    onError: (error) => {
      toast.error(error.message || "Failed to delete ticket");
    },
  });
}
