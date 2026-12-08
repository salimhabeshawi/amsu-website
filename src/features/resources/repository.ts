import { resources } from "@/content/resources";
import { resourceSchema } from "./schema";

export async function getResources() {
  return resourceSchema.array().parse(resources);
}
