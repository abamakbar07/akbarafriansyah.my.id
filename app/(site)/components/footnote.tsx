'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useId, useState } from 'react';
import type { ReactNode } from 'react';

type FootnoteProps = {
  index?: number;
  label?: string;
  children: ReactNode;
};

export function Footnote({ index, label, children }: FootnoteProps) {
  const generatedId = useId();
  const [open, setOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const displayLabel = label ?? String(index ?? '✶');
  const contentId = `${generatedId}-footnote`;

  return (
    <span className="relative inline-flex items-start">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={contentId}
        onClick={() => setOpen((value) => !value)}
        onBlur={() => setOpen(false)}
        className="mx-0.5 rounded-full bg-signal/15 px-1.5 py-0.5 font-mono text-[0.7rem] font-medium text-signal-ink transition hover:bg-signal/25"
      >
        <sup>{displayLabel}</sup>
      </button>
      <AnimatePresence>
        {open ? (
          <motion.span
            id={contentId}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0, y: 0 } : { opacity: 0, y: 4 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
            className="absolute left-1/2 z-20 mt-6 w-64 -translate-x-1/2 rounded-lg border border-line bg-surface p-3 text-left text-xs leading-relaxed text-ink shadow-xl"
          >
            {children}
          </motion.span>
        ) : null}
      </AnimatePresence>
    </span>
  );
}
