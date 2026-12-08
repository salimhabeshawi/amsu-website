// SAMPLE CONTENT. Put files in public/files and point `url` to them.
import type { ResourceInput } from "@/features/resources/schema";

export const resources: ResourceInput[] = [
  {
    id: "res-001",
    slug: "new-student-guide",
    isPlaceholder: true,
    title: "New student guide",
    description: "Where to go and whom to ask in your first weeks.",
    category: "For new students",
    url: "/files/sample-document.pdf",
    kind: "PDF",
  },
  {
    id: "res-002",
    slug: "tutorial-timetable",
    isPlaceholder: true,
    title: "Tutorial timetable",
    description: "Courses, times and rooms for this semester.",
    category: "Academics",
    url: "/files/sample-document.pdf",
    kind: "PDF",
  },
  {
    id: "res-003",
    slug: "study-reading-list",
    isPlaceholder: true,
    title: "Study circle reading list",
    description: "Texts used in the current halaqa series.",
    category: "Study circles",
    url: "/files/sample-document.pdf",
    kind: "PDF",
  },
  {
    id: "res-004",
    slug: "university-website",
    isPlaceholder: false,
    title: "University website",
    description: "Official AASTU website.",
    category: "Academics",
    url: "http://www.aastu.edu.et",
    kind: "Link",
  },
];
