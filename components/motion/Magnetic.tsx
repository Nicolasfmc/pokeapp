"use client";

import { useRef, useState } from "react";
import { useReducedMotion } from "@mantine/hooks";
import classes from "./motion.module.css";

type MagneticProps = {
  children: React.ReactNode;
  /** Deslocamento máximo em px. */
  strength?: number;
  className?: string;
};

/**
 * Puxa levemente o botão na direção do cursor (só com mouse; toque e
 * prefers-reduced-motion ficam parados). Usado nas chamadas principais.
 */
export function Magnetic({ children, strength = 6, className }: MagneticProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduceMotion = useReducedMotion();
  const [tracking, setTracking] = useState(false);

  function onPointerMove(event: React.PointerEvent<HTMLSpanElement>) {
    if (reduceMotion || event.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    ref.current.style.setProperty("--mx", `${(dx * strength).toFixed(2)}px`);
    ref.current.style.setProperty("--my", `${(dy * strength * 0.6).toFixed(2)}px`);
    if (!tracking) setTracking(true);
  }

  function onPointerLeave() {
    ref.current?.style.setProperty("--mx", "0px");
    ref.current?.style.setProperty("--my", "0px");
    setTracking(false);
  }

  return (
    <span
      ref={ref}
      className={`${classes.magnetic} ${className ?? ""}`}
      data-tracking={tracking || undefined}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      {children}
    </span>
  );
}
