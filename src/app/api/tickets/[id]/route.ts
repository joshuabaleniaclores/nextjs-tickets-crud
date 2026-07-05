import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { updateTicketSchema } from "@/schemas/ticket.schema";
import { errorResponse } from "../route";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(_request: NextRequest, { params }: RouteParams) {
  const { id } = await params;
  const ticket = await prisma.ticket.findUnique({ where: { id: Number(id) } });

  if (!ticket) {
    return errorResponse("Ticket not found", "NOT_FOUND", 404);
  }

  return NextResponse.json(ticket);
}

export async function PATCH(request: NextRequest, { params }: RouteParams) {
  const { id } = await params;
  const ticketId = Number(id);

  const existing = await prisma.ticket.findUnique({ where: { id: ticketId } });
  if (!existing) {
    return errorResponse("Ticket not found", "NOT_FOUND", 404);
  }

  const body = await request.json();
  const result = updateTicketSchema.safeParse(body);

  if (!result.success) {
    return errorResponse(result.error.issues[0].message, "VALIDATION_ERROR", 400);
  }

  const ticket = await prisma.ticket.update({ where: { id: ticketId }, data: result.data });
  return NextResponse.json(ticket);
}

export async function DELETE(_request: NextRequest, { params }: RouteParams) {
  const { id } = await params;
  const ticketId = Number(id);

  const existing = await prisma.ticket.findUnique({ where: { id: ticketId } });
  if (!existing) {
    return errorResponse("Ticket not found", "NOT_FOUND", 404);
  }

  await prisma.ticket.delete({ where: { id: ticketId } });
  return NextResponse.json({ message: "Ticket deleted" });
}
