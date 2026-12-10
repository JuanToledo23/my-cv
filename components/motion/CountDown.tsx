"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/motion/setup";
import { duration, ease, media } from "@/lib/motion/tokens";

/**
 * A number that counts from `from` down to `to` once, when it enters the viewport.
 * The server renders the final value; the counting span is hidden from assistive
 * technology, so the parent provides the full figure as text for screen readers. The span is sized in `ch` with tabular
 * figures: number and suffix sit in a box wide enough for the longest value, left
 * aligned, so the changing digits never move anything outside it. Reduced motion:
 * final value.
 */
export function CountDown({
  from,
  to,
  suffix,
  className,
}: {
  from: number;
  to: number;
  /** Rendered after the number inside the same box (e.g. the unit). */
  suffix?: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const digits = Math.max(String(from).length, String(to).length);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add({ reduce: media.reduce, motion: media.noReduce }, (context) => {
      if (context.conditions?.reduce) return;
      // Already on screen at load: leave the final value.
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
      const state = { value: from };
      el.textContent = String(from);
      const trigger = ScrollTrigger.create({
        trigger: el,
        start: "top 85%",
        once: true,
        onEnter: () => {
          gsap.to(state, {
            value: to,
            duration: duration.cinematic,
            ease: ease.enterSoft,
            onUpdate: () => {
              el.textContent = String(Math.round(state.value));
            },
          });
        },
      });
      return () => {
        trigger.kill();
        el.textContent = String(to);
      };
    });
    return () => mm.revert();
  }, [from, to]);

  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-baseline ${className ?? ""}`}
      // Room for the longest number plus the suffix; the spare space trails the line.
      style={{ minWidth: `calc(${digits}ch + 0.8em)` }}
    >
      <span ref={ref} className="tabular-nums">
        {to}
      </span>
      {suffix}
    </span>
  );
}
