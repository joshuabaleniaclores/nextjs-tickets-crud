import { api } from "@/lib/axios";
import {
  getTickets,
  getTicketById,
  addTicket,
  updateTicket,
  deleteTicket,
} from "@/services/ticket.service";

jest.mock("@/lib/axios", () => ({
  api: {
    get: jest.fn(),
    post: jest.fn(),
    patch: jest.fn(),
    delete: jest.fn(),
  },
}));

const mockedApi = api as jest.Mocked<typeof api>;

describe("ticket.service", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("getTickets requests the list endpoint with params", async () => {
    const payload = { tickets: [], total: 0, skip: 0, limit: 10 };
    mockedApi.get.mockResolvedValue({ data: payload });

    const result = await getTickets({ limit: 10, skip: 0 });

    expect(mockedApi.get).toHaveBeenCalledWith("/tickets", { params: { limit: 10, skip: 0 } });
    expect(result).toEqual(payload);
  });

  it("getTicketById requests a single ticket by id", async () => {
    const ticket = { id: 1, title: "t", description: "d", status: "open", priority: "medium" };
    mockedApi.get.mockResolvedValue({ data: ticket });

    const result = await getTicketById(1);

    expect(mockedApi.get).toHaveBeenCalledWith("/tickets/1");
    expect(result).toEqual(ticket);
  });

  it("addTicket posts the payload", async () => {
    const payload = { title: "t", description: "d", status: "open" as const, priority: "medium" as const };
    const created = { id: 1, ...payload };
    mockedApi.post.mockResolvedValue({ data: created });

    const result = await addTicket(payload);

    expect(mockedApi.post).toHaveBeenCalledWith("/tickets", payload);
    expect(result).toEqual(created);
  });

  it("updateTicket patches the given id", async () => {
    const payload = { status: "closed" as const };
    const updated = { id: 1, title: "t", description: "d", status: "closed", priority: "medium" };
    mockedApi.patch.mockResolvedValue({ data: updated });

    const result = await updateTicket(1, payload);

    expect(mockedApi.patch).toHaveBeenCalledWith("/tickets/1", payload);
    expect(result).toEqual(updated);
  });

  it("deleteTicket deletes the given id", async () => {
    mockedApi.delete.mockResolvedValue({ data: { message: "Ticket deleted" } });

    const result = await deleteTicket(1);

    expect(mockedApi.delete).toHaveBeenCalledWith("/tickets/1");
    expect(result).toEqual({ message: "Ticket deleted" });
  });
});
