"use client";

import { HTMLMotionProps, motion } from "framer-motion";
import { cn } from "@/lib/utils";

type ButtonProps = HTMLMotionProps<"button"> & {
  size?: "md" | "lg";
};

export function Button({ className, size = "md", ...props }: ButtonProps) {
  const padding = size === "lg" ? "px-6 py-3 text-base" : "px-4 py-2 text-sm";
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      className={cn(
        "inline-flex items-center justify-center rounded-2xl bg-accent font-semibold text-black transition hover:brightness-110 disabled:opacity-60",
        padding,
        className,
      )}
      {...props}
    />
  );
}
