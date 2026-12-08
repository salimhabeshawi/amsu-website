import { z } from "zod";
import { record } from "@/lib/schema";

export const programSchema = record.extend({
  title: z.string(),
  summary: z.string(),
  detail: z.string(),
  rhythm: z.string(),
});
export type ProgramInput = z.input<typeof programSchema>;
