import { programs } from "@/content/programs";
import { localizeByKey } from "@/lib/localize";
import { programSchema } from "./schema";

export async function getPrograms(locale?: string) {
  return localizeByKey(programSchema.array().parse(programs), "programs", (p) => p.slug, locale);
}
