import { resources } from "@/content/resources";
import { localizeByKey } from "@/lib/localize";
import { resourceSchema } from "./schema";

export async function getResources(locale?: string) {
  return localizeByKey(resourceSchema.array().parse(resources), "resources", (r) => r.slug, locale);
}
