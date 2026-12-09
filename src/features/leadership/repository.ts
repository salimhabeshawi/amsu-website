import { getTranslations } from "next-intl/server";
import { leaders } from "@/content/leaders";
import { leaderSchema } from "./schema";

/** Newest academic year first. */
export async function getLeadersByYear() {
  const t = await getTranslations("leadership");
  const roles = t.raw("roles") as Record<string, string> | undefined;
  const placeholderName = t("placeholderName");
  const all = leaderSchema
    .array()
    .parse(leaders)
    .map((l) => ({
      ...l,
      role: roles?.[l.role] ?? l.role,
      name: l.isPlaceholder && l.name === "Name to be added" ? placeholderName : l.name,
    }));
  const years = [...new Set(all.map((l) => l.year))].sort().reverse();
  return years.map((year) => ({ year, members: all.filter((l) => l.year === year) }));
}
