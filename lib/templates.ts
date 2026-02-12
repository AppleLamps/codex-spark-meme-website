import { MemeTemplate } from "@/types/meme";

const templateDefs = [
  { name: "Space Panic", category: "Reaction" },
  { name: "Office Chaos", category: "Work" },
  { name: "Retro Sunset", category: "Pop Culture" },
  { name: "Galaxy Brain", category: "Hot Takes" },
  { name: "Tiny Violin", category: "Reaction" },
  { name: "Debug Cat", category: "Tech" },
  { name: "Lag Monster", category: "Gaming" },
  { name: "Weekend Mode", category: "Lifestyle" },
  { name: "Coffee Crash", category: "Work" },
  { name: "Deadline Glow", category: "Tech" },
  { name: "Deploy Hero", category: "Tech" },
  { name: "404 Mood", category: "Reaction" },
  { name: "Ping Storm", category: "Work" },
  { name: "Keyboard Rage", category: "Gaming" },
  { name: "Victory Lap", category: "Celebration" },
] as const;

export const MEME_TEMPLATES: MemeTemplate[] = templateDefs.map((template, index) => {
  const code = String(index + 1).padStart(2, "0");
  return {
    id: `template-${code}`,
    name: template.name,
    src: `/templates/template-${code}.svg`,
    category: template.category,
  };
});

export const TEMPLATE_CATEGORIES = Array.from(
  new Set(MEME_TEMPLATES.map((template) => template.category)),
);
