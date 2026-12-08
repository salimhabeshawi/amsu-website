// SAMPLE CONTENT. No real people. Add names, and an optional photo path such as "/images/leaders/name.jpg".
import type { LeaderInput } from "@/features/leadership/schema";

const roles = [
  ["President", "executive"],
  ["Vice president", "executive"],
  ["Secretary", "executive"],
  ["Finance officer", "executive"],
  ["Da'wah and education sector", "sector"],
  ["Academic support sector", "sector"],
  ["Charity sector", "sector"],
  ["Sisters' affairs sector", "sector"],
] as const;

export const leaders: LeaderInput[] = ["2026/27", "2025/26"].flatMap((year) =>
  roles.map(([role, group], i) => ({
    id: `ldr-${year.slice(0, 4)}-${i + 1}`,
    slug: `${year.slice(0, 4)}-${i + 1}`,
    isPlaceholder: true,
    name: "Name to be added",
    role,
    group,
    year,
  })),
);
