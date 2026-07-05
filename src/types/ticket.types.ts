export type TicketStatus = "open" | "in_progress" | "closed";
export type TicketPriority = "low" | "medium" | "high";

export interface Ticket {
  id: number;
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  createdAt: string;
  updatedAt: string;
}

export interface TicketListResponse {
  tickets: Ticket[];
  total: number;
  skip: number;
  limit: number;
}

export interface GetTicketsParams {
  limit?: number;
  skip?: number;
  status?: TicketStatus;
  priority?: TicketPriority;
}
