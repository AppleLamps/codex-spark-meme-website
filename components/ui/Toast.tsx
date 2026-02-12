"use client";

import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ToastProps {
  message: string | null;
  tone?: "default" | "error";
}

export function Toast({ message, tone = "default" }: ToastProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.p
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 24, opacity: 0 }}
          className={cn(
            "frost-panel fixed right-4 bottom-24 z-30 rounded-xl px-4 py-2 text-sm shadow-soft",
            tone === "error" && "border-hot/65 bg-hot/15 text-fg",
          )}
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}
