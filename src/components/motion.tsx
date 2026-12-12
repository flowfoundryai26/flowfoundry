"use client";

import {
  motion,
  type Variants,
  type MotionProps,
} from "framer-motion";
import {
  type ReactNode,
} from "react";

/* =========================================================
   TOKENS

   One easing curve and a short set of durations. Entrances rise
   8px, not 28; a press takes 2% off. Nothing springs, nothing
   overshoots, nothing loops.
========================================================= */

export const EASE = [0.22, 1, 0.36, 1] as const;

/* Kept as named exports because call sites import them. Both are now
   the one curve with a duration, not a spring, so no UI overshoots. */
export const SPRING = { duration: 0.32, ease: EASE } as const;
export const SPRING_SNAPPY = { duration: 0.18, ease: EASE } as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.4, ease: EASE } },
};

/* No scale on enter any more - a card that grows into place is the
   thing the brief asks us to remove. Kept as a name so the twenty
   call sites compile; it is a fade and rise like everything else. */
export const scaleIn: Variants = fadeUp;

export const stagger = (step = 0.05, delay = 0.04): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: step, delayChildren: delay } },
});

/* =========================================================
   REVEAL - a section that plays its variants once in view
========================================================= */

export function Reveal({
  children,
  className = "",
  amount = 0.15,
  step = 0.05,
  delay = 0.04,
  as = "div",
  id,
  ...rest
}: {
  children: ReactNode;
  className?: string;
  amount?: number;
  step?: number;
  delay?: number;
  id?: string;
  as?: "div" | "section" | "ul" | "ol" | "article" | "header" | "footer";
} & Omit<MotionProps, "variants" | "initial" | "whileInView" | "viewport">) {
  const Tag = motion[as];
  return (
    <Tag
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      variants={stagger(step, delay)}
      className={className}
      id={id}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* =========================================================
   WORDS - one fade and rise for a headline

   Not a per-word assembly. The headline settles; it does not
   perform. The text stays one text node, so assistive tech reads
   it directly.
========================================================= */

export function Words({
  text,
  className = "",
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
  /** Retained so existing call sites keep type-checking; no longer used. */
  step?: number;
}) {
  return (
    <motion.span
      className={`inline ${className}`}
      initial={{ y: 8, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: EASE, delay }}
    >
      {text}
    </motion.span>
  );
}
