/**
 * Names, links and contacts for the whole site. Edit here, nowhere else.
 * Leave a value as "" if you do not have it yet: the site says so instead of showing a dead link.
 */
export const site = {
  name: "AASTU Muslim Students Union",
  shortName: "AMSU",
  university: "Addis Ababa Science and Technology University",
  // Copied from the logo. Please have a fluent Arabic reader confirm it.
  arabicName: "جمعية طلاب المسلمين في جامعة أديس أبابا للعلوم والتكنولوجيا",
  description:
    "The Muslim students' jama'ah at Addis Ababa Science and Technology University: study circles, academic support, welcome for new students and community service.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  links: {
    joinForm: "", // Google Form or Telegram link used by the join button
    telegram: "",
    instagram: "",
    youtube: "",
  },
  email: "",
  meetingPlace: "",
  /** Add a verified verse or hadith with its source. Never fill this from memory. */
  featuredText: { arabic: "", translation: "", source: "" },
};

export const navItems = [
  { href: "/about", key: "about" },
  { href: "/programs", key: "programs" },
  { href: "/events", key: "events" },
  { href: "/news", key: "news" },
  { href: "/leadership", key: "leadership" },
  { href: "/resources", key: "resources" },
] as const;
