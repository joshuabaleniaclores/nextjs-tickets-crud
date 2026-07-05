import { z } from "zod";

export const VALIDATION = {
  TITLE_MIN: 1,
  TITLE_MAX: 100,
  DESCRIPTION_MIN: 1,
  DESCRIPTION_MAX: 2000,
} as const;

export const TICKET_STATUSES = ["open", "in_progress", "closed"] as const;
export const TICKET_PRIORITIES = ["low", "medium", "high"] as const;

export const addTicketSchema = z.object({
  title: z
    .string()
    .trim()
    .min(VALIDATION.TITLE_MIN, `Title must be at least ${VALIDATION.TITLE_MIN} character`)
    .max(VALIDATION.TITLE_MAX, `Title must be at most ${VALIDATION.TITLE_MAX} characters`),
  description: z
    .string()
    .trim()
    .min(VALIDATION.DESCRIPTION_MIN, `Description must be at least ${VALIDATION.DESCRIPTION_MIN} character`)
    .max(VALIDATION.DESCRIPTION_MAX, `Description must be at most ${VALIDATION.DESCRIPTION_MAX} characters`),
  status: z.enum(TICKET_STATUSES).default("open"),
  priority: z.enum(TICKET_PRIORITIES).default("medium"),
});

export type AddTicketFormValues = z.infer<typeof addTicketSchema>;
export type AddTicketFormInput = z.input<typeof addTicketSchema>;

export const updateTicketSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(VALIDATION.TITLE_MIN, `Title must be at least ${VALIDATION.TITLE_MIN} character`)
      .max(VALIDATION.TITLE_MAX, `Title must be at most ${VALIDATION.TITLE_MAX} characters`)
      .optional(),
    description: z
      .string()
      .trim()
      .min(VALIDATION.DESCRIPTION_MIN, `Description must be at least ${VALIDATION.DESCRIPTION_MIN} character`)
      .max(VALIDATION.DESCRIPTION_MAX, `Description must be at most ${VALIDATION.DESCRIPTION_MAX} characters`)
      .optional(),
    status: z.enum(TICKET_STATUSES).optional(),
    priority: z.enum(TICKET_PRIORITIES).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });

export type UpdateTicketFormValues = z.infer<typeof updateTicketSchema>;
