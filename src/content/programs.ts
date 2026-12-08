// SAMPLE CONTENT. Confirm each program, then set isPlaceholder: false.
import type { ProgramInput } from "@/features/programs/schema";

export const programs: ProgramInput[] = [
  {
    id: "prg-001",
    slug: "quran-circles",
    isPlaceholder: true,
    title: "Qur'an circles",
    summary: "Small groups for reading, tajwid and memorisation, arranged by level.",
    detail:
      "A circle meets with a student lead who listens to each member read. Beginners are welcome.",
    rhythm: "Weekly",
  },
  {
    id: "prg-002",
    slug: "study-halaqas",
    isPlaceholder: true,
    title: "Study halaqas",
    summary: "Guided study of Islamic basics, character and student life.",
    detail: "Each series follows a short reading list agreed in advance, with time for questions.",
    rhythm: "Weekly",
  },
  {
    id: "prg-003",
    slug: "academic-support",
    isPlaceholder: true,
    title: "Academic support and tutorials",
    summary: "Senior students help with courses, exams and projects.",
    detail:
      "Tutorials are organised by department, with extra sessions before mid and final exams.",
    rhythm: "Through the semester",
  },
  {
    id: "prg-004",
    slug: "new-student-welcome",
    isPlaceholder: true,
    title: "New student welcome",
    summary: "Orientation, a guide through campus and a senior contact for each newcomer.",
    detail: "We help with the first weeks: where things are, where to pray and whom to ask.",
    rhythm: "Start of the year",
  },
  {
    id: "prg-005",
    slug: "charity-and-service",
    isPlaceholder: true,
    title: "Charity and community service",
    summary: "Collecting for students in need and serving neighbours around campus.",
    detail: "Support is handled discreetly by the charity sector.",
    rhythm: "Each semester",
  },
  {
    id: "prg-006",
    slug: "ramadan",
    isPlaceholder: true,
    title: "Ramadan activities",
    summary: "Shared iftar, reminders and support for students fasting away from home.",
    detail: "Volunteers plan meals and schedules before the month begins.",
    rhythm: "During Ramadan",
  },
];
