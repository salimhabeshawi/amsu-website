import { z } from "zod";
import { record } from "@/lib/schema";

export const resourceSchema = record.extend({
  title: z.string(),
  description: z.string(),
  category: z.string(),
  url: z.string(),
  kind: z.enum(["PDF", "Link"]),
});
export type ResourceInput = z.input<typeof resourceSchema>;
