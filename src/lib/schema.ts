import { z } from "zod";

/** Fields every record shares, so each maps cleanly to a database table later. */
export const record = z.object({
  id: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  isPlaceholder: z.boolean(),
});
