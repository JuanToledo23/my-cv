"use client";

import { useEffect } from "react";
import { gsap, isTouch } from "@/lib/motion/setup";
import { onHoverOrTap } from "@/lib/motion/interaction";
import { duration, ease, media } from "@/lib/motion/tokens";

/** Arrow shift on hover, in px (catalog value). */
const ARROW_SHIFT = 6;
/** Time the hover state holds after a tap, in seconds. */
const HOLD = duration.base;

/**
 * Button hover states (catalog example 04), restrained: a fill grows behind the label
 * (primary: left to right; secondary: bottom to top) and the arrow moves 6 px in its direction. Pointer
 * hover and keyboard focus show it; on touch a tap plays in, holds and plays out.
 * Wires every `[data-hover]` element on the page. Only transform and opacity change.
 * Reduced motion or no JavaScript: CSS changes the background color instead.
 */
export function HoverStates() {
  useEffect(() => {
    const cleanups: Array<() => void> = [];
    const mm = gsap.matchMedia();
    mm.add({ reduce: media.reduce, motion: media.noReduce }, (context) => {
      if (context.conditions?.reduce) return;
      const touch = isTouch();
      for (const element of document.querySelectorAll<HTMLElement>("[data-hover]")) {
        const fill = element.querySelector<HTMLElement>("[data-fill]");
        const arrows = Array.from(element.querySelectorAll<HTMLElement>("[data-arrow]"));
        const axis = arrows[0]?.dataset.arrow === "down" ? "y" : "x";
        const vertical = element.dataset.hover === "secondary";
        if (fill) gsap.set(fill, { opacity: 1, scaleX: vertical ? 1 : 0, scaleY: vertical ? 0 : 1 });
        const to = (state: "rest" | "hover", extra: gsap.TweenVars = {}) => {
          const on = state === "hover" ? 1 : 0;
          if (fill)
            gsap.to(fill, {
              ...(vertical ? { scaleY: on } : { scaleX: on }),
              duration: duration.base,
              ease: ease.enterSoft,
              overwrite: "auto",
              ...extra,
            });
          if (arrows.length)
            gsap.to(arrows, {
              [axis]: on * ARROW_SHIFT,
              duration: duration.base,
              ease: ease.enterSoft,
              overwrite: "auto",
              ...extra,
            });
        };
        if (touch) {
          const onClick = () => {
            to("hover");
            to("rest", { delay: duration.base + HOLD });
          };
          element.addEventListener("click", onClick);
          cleanups.push(() => element.removeEventListener("click", onClick));
        } else {
          cleanups.push(
            onHoverOrTap(element, { enter: () => to("hover"), leave: () => to("rest") }, { playOnEnter: false }),
          );
        }
      }
      return () => {
        cleanups.splice(0).forEach((fn) => fn());
      };
    });
    return () => mm.revert();
  }, []);
  return null;
}
