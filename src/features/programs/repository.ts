import { programs } from "@/content/programs";
import { programSchema } from "./schema";

export async function getPrograms() {
  return programSchema.array().parse(programs);
}
