"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { LINKS } from "@/lib/constants";

export function FloatingCTA() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    setVisible(y > 420);
  });

  return (
    <motion.a
      href={LINKS.planity}
      target="_blank"
      rel="noopener noreferrer"
      initial={false}
      animate={{
        opacity: visible ? 1 : 0,
        y: visible ? 0 : 24,
        pointerEvents: visible ? "auto" : "none",
      }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-5 right-4 z-50 flex min-h-12 items-center gap-2 rounded-full bg-neon px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_40px_rgba(255,79,163,0.45)] sm:bottom-8 sm:right-6 sm:px-6"
      aria-label="Réserver sur Planity"
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
      </span>
      Réserver
    </motion.a>
  );
}
