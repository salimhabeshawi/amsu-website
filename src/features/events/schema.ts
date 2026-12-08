import { z } from "zod";
import { record } from "@/lib/schema";

export const eventSchema = record.extend({
  title: z.string(),
  startsAt: z.iso.datetime({ offset: true }),
  location: z.string(),
  summary: z.string(),
  body: z.array(z.string()),
  image: z.string().optional(),
  imageAlt: z.string().optional(),
});
export type EventInput = z.input<typeof eventSchema>;
export type Event = z.infer<typeof eventSchema>;
