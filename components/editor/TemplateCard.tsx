"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MemeTemplate } from "@/types/meme";
import { cn } from "@/lib/utils";

interface TemplateCardProps {
  template: MemeTemplate;
  selected: boolean;
  onClick: () => void;
}

export function TemplateCard({ template, selected, onClick }: TemplateCardProps) {
  return (
    <motion.button
      type="button"
      aria-pressed={selected}
      aria-label={`Select template ${template.name} in ${template.category}`}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={cn(
        "group w-full overflow-hidden rounded-2xl border bg-panel text-left transition",
        selected
          ? "border-primary/70 ring-2 ring-primary/25"
          : "border-line hover:border-accent/55",
      )}
    >
      <Image src={template.src} alt={template.name} width={160} height={96} className="h-24 w-full object-cover saturate-[1.12]" />
      <div className="px-3 py-2">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted group-hover:text-fg">
          {template.name}
        </p>
        <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-accent/85">{template.category}</p>
      </div>
    </motion.button>
  );
}
