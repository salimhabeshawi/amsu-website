/**
 * Names, links and contacts for the whole site. Edit here, nowhere else.
 * Leave a value as "" if you do not have it yet: the site says so instead of showing a dead link.
 */
export const site = {
  name: "AASTU Muslim Students Union",
  shortName: "AMSU",
  university: "Addis Ababa Science and Technology University",
  arabicName: "جمعية طلاب المسلمين في جامعة أديس أبابا للعلوم والتكنولوجيا",
  description:
    "The Muslim students' jama'ah at Addis Ababa Science and Technology University: study circles, academic support, welcome for new students and community service.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  links: {
    telegram: "https://t.me/aastumuslims?direct",
    masjidMap: "https://maps.app.goo.gl/inPiFLFGSEFgiVxD7",
    masjidEmbed:
      "https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s8.894590,38.811756!6i16",
  },
  phone: "+251986164265",
  email: "",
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
