import { z } from "zod";
import { record } from "@/lib/schema";

export const leaderSchema = record.extend({
  name: z.string(),
  role: z.string(),
  group: z.enum(["executive", "sector"]),
  year: z.string(),
  photo: z.string().optional(),
});
export type LeaderInput = z.input<typeof leaderSchema>;
export type Leader = z.infer<typeof leaderSchema>;
