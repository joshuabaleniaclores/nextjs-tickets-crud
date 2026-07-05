import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { addTicketSchema, TICKET_STATUSES, TICKET_PRIORITIES } from "@/schemas/ticket.schema";

export function errorResponse(message: string, code: string, statusCode: number) {
  return NextResponse.json({ message, code, statusCode }, { status: statusCode });
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const limitParam = searchParams.get("limit");
  const skipParam = searchParams.get("skip");
  const statusParam = searchParams.get("status");
  const priorityParam = searchParams.get("priority");

  const limit = limitParam ? Number(limitParam) : 10;
  const skip = skipParam ? Number(skipParam) : 0;

  const where: Record<string, string> = {};
  if (statusParam && (TICKET_STATUSES as readonly string[]).includes(statusParam)) {
    where.status = statusParam;
  }
  if (priorityParam && (TICKET_PRIORITIES as readonly string[]).includes(priorityParam)) {
    where.priority = priorityParam;
  }

  const [tickets, total] = await Promise.all([
    prisma.ticket.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: "desc" },
    }),
    prisma.ticket.count({ where }),
  ]);

  return NextResponse.json({ tickets, total, skip, limit });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const result = addTicketSchema.safeParse(body);

  if (!result.success) {
    return errorResponse(result.error.issues[0].message, "VALIDATION_ERROR", 400);
  }

  const ticket = await prisma.ticket.create({ data: result.data });
  return NextResponse.json(ticket, { status: 201 });
}
