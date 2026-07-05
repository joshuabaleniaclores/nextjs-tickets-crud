import { addTicketSchema, updateTicketSchema, VALIDATION } from "@/schemas/ticket.schema";

describe("addTicketSchema", () => {
  it("accepts a valid ticket", () => {
    const result = addTicketSchema.safeParse({
      title: "Fix login bug",
      description: "Users can't log in with SSO",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.status).toBe("open");
      expect(result.data.priority).toBe("medium");
    }
  });

  it("trims title and description", () => {
    const result = addTicketSchema.safeParse({
      title: "  Fix login bug  ",
      description: "  Users can't log in  ",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.title).toBe("Fix login bug");
    }
  });

  it("rejects an empty title", () => {
    const result = addTicketSchema.safeParse({ title: "", description: "Valid description" });
    expect(result.success).toBe(false);
  });

  it("rejects a title longer than the max", () => {
    const result = addTicketSchema.safeParse({
      title: "a".repeat(VALIDATION.TITLE_MAX + 1),
      description: "Valid description",
    });
    expect(result.success).toBe(false);
  });

  it("rejects an invalid status", () => {
    const result = addTicketSchema.safeParse({
      title: "Valid title",
      description: "Valid description",
      status: "archived",
    });
    expect(result.success).toBe(false);
  });
});

describe("updateTicketSchema", () => {
  it("accepts a partial update with a single field", () => {
    const result = updateTicketSchema.safeParse({ status: "closed" });
    expect(result.success).toBe(true);
  });

  it("rejects an empty object", () => {
    const result = updateTicketSchema.safeParse({});
    expect(result.success).toBe(false);
  });

  it("rejects an invalid priority", () => {
    const result = updateTicketSchema.safeParse({ priority: "urgent" });
    expect(result.success).toBe(false);
  });
});
