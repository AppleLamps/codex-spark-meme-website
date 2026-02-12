"use client";

import { AnimatePresence, motion } from "framer-motion";

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.p
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 24, opacity: 0 }}
          className="fixed right-4 bottom-24 z-30 rounded-xl border border-white/15 bg-card px-4 py-2 text-sm shadow-soft"
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}
