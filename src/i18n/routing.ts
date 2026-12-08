import { defineRouting } from "next-intl/routing";

// To add Amharic or Arabic: add "am" / "ar" here and create src/messages/<locale>.json.
export const routing = defineRouting({
  locales: ["en"],
  defaultLocale: "en",
  localePrefix: "as-needed",
});
