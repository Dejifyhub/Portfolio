"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import type { HTMLMotionProps } from "framer-motion";
import type { PointerEvent } from "react";
import { useReducedMotionPreference } from "@/components/animations/useReducedMotionPreference";

type MagneticLinkProps = HTMLMotionProps<"a"> & {
  strength?: number;
};

export function MagneticLink({
  children,
  onPointerMove,
  onPointerLeave,
  strength = 10,
  style,
  ...props
}: MagneticLinkProps) {
  const reduceMotion = useReducedMotionPreference();
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });

  function handlePointerMove(event: PointerEvent<HTMLAnchorElement>) {
    onPointerMove?.(event);
    if (reduceMotion || event.pointerType !== "mouse") return;

    const bounds = event.currentTarget.getBoundingClientRect();
    x.set(((event.clientX - bounds.left) / bounds.width - 0.5) * strength);
    y.set(((event.clientY - bounds.top) / bounds.height - 0.5) * strength);
  }

  function handlePointerLeave(event: PointerEvent<HTMLAnchorElement>) {
    onPointerLeave?.(event);
    x.set(0);
    y.set(0);
  }

  return (
    <motion.a
      {...props}
      data-cursor="interactive"
      style={{ ...style, x: reduceMotion ? 0 : x, y: reduceMotion ? 0 : y }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      whileHover={reduceMotion ? undefined : { scale: 1.025 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
    >
      {children}
    </motion.a>
  );
}
