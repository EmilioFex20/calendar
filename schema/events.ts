import { z } from "zod";

export const eventFormSchema = z
  .object({
    name: z.string().min(1, { message: "Required" }),
    description: z.string().optional().nullable(),
    isActive: z.boolean().default(true),
    durationInMinutes: z.coerce
      .number<string>()
      .positive("Duration muts be greater than 0")
      .max(60 * 12, `Duration must be less than 12 hours (${60 * 12} minutes)`),
  })
  .required();

export type EventFormValues = z.infer<typeof eventFormSchema>;
