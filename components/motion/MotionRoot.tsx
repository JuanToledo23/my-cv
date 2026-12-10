"use client";

import { useEffect } from "react";
import { initMotion } from "@/lib/motion/setup";
import { holdViewportHeight } from "@/lib/motion/viewport";

/**
 * Smooth scrolling (Lenis on the GSAP ticker), anchor and deep-link landing, and the
 * stable viewport unit. Renders nothing. Everything is torn down on unmount; the locale
 * switch is a full navigation to the other root layout, so it unmounts too.
 */
export function MotionRoot() {
  useEffect(() => {
    const stopMotion = initMotion();
    const releaseVh = holdViewportHeight();
    return () => {
      releaseVh();
      stopMotion();
    };
  }, []);
  return null;
}
