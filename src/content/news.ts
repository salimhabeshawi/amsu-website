// SAMPLE CONTENT. Replace with real announcements.
import type { ArticleInput } from "@/features/news/schema";

export const articles: ArticleInput[] = [
  {
    id: "news-001",
    slug: "quran-circle-registration",
    isPlaceholder: true,
    title: "Registration for Qur'an circles is open",
    publishedAt: "2026-11-30",
    summary: "Groups are arranged by level and by the times that suit your class schedule.",
    body: [
      "Whether you are starting with the letters or revising what you have memorised, there is a group for you.",
      "To register, reach out through the Contact page and mention your preferred time.",
    ],
  },
  {
    id: "news-002",
    slug: "call-for-tutors",
    isPlaceholder: true,
    title: "Call for volunteer tutors",
    publishedAt: "2026-11-18",
    summary:
      "If you did well in a first or second year course, one hour a week can help someone a lot.",
    body: [
      "Tell the academic sector which course you can help with and when you are free.",
      "No teaching experience is needed.",
    ],
  },
  {
    id: "news-003",
    slug: "new-website",
    isPlaceholder: true,
    title: "AMSU now has a website",
    publishedAt: "2026-11-05",
    summary: "Programs, events and announcements are now in one place.",
    body: ["Tell us what is missing or wrong so we can improve it."],
  },
];
