import { api } from "@/lib/axios";
import type { Ticket, TicketListResponse, GetTicketsParams } from "@/types/ticket.types";
import type { AddTicketFormValues, UpdateTicketFormValues } from "@/schemas/ticket.schema";

export async function getTickets(params: GetTicketsParams = {}): Promise<TicketListResponse> {
  const { data } = await api.get<TicketListResponse>("/tickets", { params });
  return data;
}

export async function getTicketById(id: number): Promise<Ticket> {
  const { data } = await api.get<Ticket>(`/tickets/${id}`);
  return data;
}

export async function addTicket(payload: AddTicketFormValues): Promise<Ticket> {
  const { data } = await api.post<Ticket>("/tickets", payload);
  return data;
}

export async function updateTicket(id: number, payload: UpdateTicketFormValues): Promise<Ticket> {
  const { data } = await api.patch<Ticket>(`/tickets/${id}`, payload);
  return data;
}

export async function deleteTicket(id: number): Promise<{ message: string }> {
  const { data } = await api.delete<{ message: string }>(`/tickets/${id}`);
  return data;
}
