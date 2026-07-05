import { create } from "zustand";
import type { TicketPriority, TicketStatus } from "@/types/ticket.types";

interface TicketFiltersState {
  status: TicketStatus | "all";
  priority: TicketPriority | "all";
  setStatus: (status: TicketStatus | "all") => void;
  setPriority: (priority: TicketPriority | "all") => void;
  reset: () => void;
}

export const useTicketFiltersStore = create<TicketFiltersState>((set) => ({
  status: "all",
  priority: "all",
  setStatus: (status) => set({ status }),
  setPriority: (priority) => set({ priority }),
  reset: () => set({ status: "all", priority: "all" }),
}));
