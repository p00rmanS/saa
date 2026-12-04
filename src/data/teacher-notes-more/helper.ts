import type { TeacherNotes } from "@/lib/types";

export const t = (english: string, taglish: string, ...proTips: string[]): TeacherNotes => ({
  english,
  taglish,
  proTips,
});
