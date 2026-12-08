import { z } from "zod";
import { record } from "@/lib/schema";

export const articleSchema = record.extend({
  title: z.string(),
  publishedAt: z.iso.date(),
  summary: z.string(),
  body: z.array(z.string()),
});
export type ArticleInput = z.input<typeof articleSchema>;
export type Article = z.infer<typeof articleSchema>;
