import { leaders } from "@/content/leaders";
import { leaderSchema } from "./schema";

/** Newest academic year first. */
export async function getLeadersByYear() {
  const all = leaderSchema.array().parse(leaders);
  const years = [...new Set(all.map((l) => l.year))].sort().reverse();
  return years.map((year) => ({ year, members: all.filter((l) => l.year === year) }));
}
