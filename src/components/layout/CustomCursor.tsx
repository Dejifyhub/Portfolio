"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { useReducedMotionPreference } from "@/components/animations/useReducedMotionPreference";

export function CustomCursor() {
  const reduceMotion = useReducedMotionPreference();
  const [interactive, setInteractive] = useState(false);
  const x = useSpring(useMotionValue(-100), { stiffness: 500, damping: 38, mass: 0.25 });
  const y = useSpring(useMotionValue(-100), { stiffness: 500, damping: 38, mass: 0.25 });

  useEffect(() => {
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (reduceMotion || !pointerQuery.matches) return;

    document.body.classList.add("has-custom-cursor");

    function onPointerMove(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      x.set(event.clientX);
      y.set(event.clientY);
    }

    function onPointerOver(event: PointerEvent) {
      const target = event.target;
      setInteractive(
        target instanceof Element &&
          Boolean(target.closest("a, button, [data-cursor='interactive']")),
      );
    }

    function onPointerOut(event: PointerEvent) {
      const target = event.relatedTarget;
      setInteractive(
        target instanceof Element &&
          Boolean(target.closest("a, button, [data-cursor='interactive']")),
      );
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerover", onPointerOver);
    document.addEventListener("pointerout", onPointerOut);

    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("pointerout", onPointerOut);
    };
  }, [reduceMotion, x, y]);

  return (
    <div className={`custom-cursor${interactive ? " is-interactive" : ""}`} aria-hidden="true">
      <motion.span className="custom-cursor-ring" style={{ x, y }} />
      <motion.span className="custom-cursor-dot" style={{ x, y }} />
    </div>
  );
}
