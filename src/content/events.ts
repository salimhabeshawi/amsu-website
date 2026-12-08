// SAMPLE CONTENT. Dates and details are invented placeholders. Set isPlaceholder: false on real items.
import type { EventInput } from "@/features/events/schema";

export const events: EventInput[] = [
  {
    id: "evt-001",
    slug: "new-student-welcome",
    isPlaceholder: true,
    title: "Welcome gathering for new students",
    startsAt: "2027-02-12T14:00:00+03:00",
    location: "Meeting place to be announced",
    summary:
      "Meet the committee, get a campus orientation and find a study partner from your department.",
    body: [
      "Bring your questions about campus life, prayer arrangements and registration.",
      "Senior students will be grouped by department so you can meet someone who has taken your courses.",
    ],
    image: "/images/event-welcome.jpg",
    imageAlt: "Placeholder for a photo of the welcome gathering",
  },
  {
    id: "evt-002",
    slug: "mid-semester-tutorials",
    isPlaceholder: true,
    title: "Mid-semester tutorial weekend: mathematics, physics and programming",
    startsAt: "2027-03-06T09:00:00+03:00",
    location: "Room to be announced",
    summary: "Senior students walk through past exam topics in small groups.",
    body: [
      "Sessions run by course, with time for individual questions.",
      "Bring your lecture notes and the problems you found hardest.",
    ],
    image: "/images/event-tutorial.jpg",
    imageAlt: "Placeholder for a photo of a tutorial session",
  },
  {
    id: "evt-003",
    slug: "community-service-day",
    isPlaceholder: true,
    title: "Community service day",
    startsAt: "2027-04-03T08:30:00+03:00",
    location: "Gathering point to be announced",
    summary: "A morning of cleaning and collecting supplies for neighbours near campus.",
    body: [
      "Wear clothes you can work in.",
      "The charity sector will share what to bring a week before.",
    ],
    image: "/images/event-service.jpg",
    imageAlt: "Placeholder for a photo of community service",
  },
  {
    id: "evt-004",
    slug: "first-semester-closing",
    isPlaceholder: true,
    title: "First semester closing program",
    startsAt: "2026-10-17T14:00:00+03:00",
    location: "Meeting place to be announced",
    summary: "Reflections on the semester and handover notes from each sector.",
    body: ["Each sector reported on what it did and what it plans to change."],
    image: "/images/event-welcome.jpg",
    imageAlt: "Placeholder for a photo of the closing program",
  },
];
