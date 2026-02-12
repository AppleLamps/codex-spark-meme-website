import { MemeTemplate } from "@/types/meme";

const names = [
  "Space Panic",
  "Office Chaos",
  "Retro Sunset",
  "Galaxy Brain",
  "Tiny Violin",
  "Debug Cat",
  "Lag Monster",
  "Weekend Mode",
  "Coffee Crash",
  "Deadline Glow",
  "Deploy Hero",
  "404 Mood",
  "Ping Storm",
  "Keyboard Rage",
  "Victory Lap",
] as const;

export const MEME_TEMPLATES: MemeTemplate[] = names.map((name, index) => {
  const code = String(index + 1).padStart(2, "0");
  return {
    id: `template-${code}`,
    name,
    src: `/templates/template-${code}.svg`,
  };
});
