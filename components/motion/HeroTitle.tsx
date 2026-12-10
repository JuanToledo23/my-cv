"use client";

import { useLayoutEffect, useRef } from "react";
import { SplitText } from "gsap/SplitText";
import { gsap } from "@/lib/motion/setup";
import { duration, ease, media, stagger } from "@/lib/motion/tokens";
import { noDanglingShortWords } from "@/lib/typography";

gsap.registerPlugin(SplitText);

/** Extra distance below the mask, in em, so no ascender shows at the start. */
const HIDDEN_EXTRA_EM = 0.3;

/**
 * Hero H1: line-by-line mask reveal on load (catalog example 02). The title is plain
 * server-rendered text; CSS holds it back only when scripts run and motion is allowed,
 * and shows it after 1.2 s if this never runs. Reduced motion: no split, no movement.
 */
export function HeroTitle({ id, text, className }: { id: string; text: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add({ reduce: media.reduce, motion: media.noReduce }, (context) => {
      if (context.conditions?.reduce) {
        el.dataset.ready = "";
        return;
      }
      let first = true;
      const split = SplitText.create(el, {
        type: "lines",
        mask: "lines",
        linesClass: "reveal-line",
        // The heading keeps its own text for assistive technology.
        aria: "none",
        autoSplit: true,
        onSplit(self) {
          el.dataset.ready = "";
          const tween = gsap.from(self.lines, {
            y: (_i: number, line: HTMLElement) =>
              (line.parentElement?.offsetHeight ?? 0) + parseFloat(getComputedStyle(line).fontSize) * HIDDEN_EXTRA_EM,
            duration: duration.slow,
            ease: ease.enter,
            stagger: stagger.loose,
          });
          // Re-splits after resizes or font loads keep the finished state.
          if (!first) tween.progress(1);
          first = false;
          return tween;
        },
      });
      return () => split.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <h1 ref={ref} id={id} data-hero-title className={className}>
      {noDanglingShortWords(text)}
    </h1>
  );
}
