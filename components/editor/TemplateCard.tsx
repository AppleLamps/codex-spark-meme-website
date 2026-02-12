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
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={cn(
        "group min-w-40 overflow-hidden rounded-2xl border bg-card text-left",
        selected ? "border-accent" : "border-white/10",
      )}
    >
      <Image src={template.src} alt={template.name} width={160} height={96} className="h-24 w-full object-cover" />
      <p className="px-3 py-2 text-xs text-muted group-hover:text-fg">{template.name}</p>
    </motion.button>
  );
}
