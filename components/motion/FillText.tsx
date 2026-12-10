"use client";

import { useLayoutEffect, useRef } from "react";
import { SplitText } from "gsap/SplitText";
import { gsap } from "@/lib/motion/setup";
import { duration, ease, media, scrub, stagger } from "@/lib/motion/tokens";

gsap.registerPlugin(SplitText);

/**
 * Opacity of a word before it fills. Ink at 0.47 on paper measures 3.08:1, the
 * large-text minimum, so the dim words stay readable (the statement is 24 px or more).
 */
const DIM = 0.47;

/**
 * Scroll-filled statement (catalog example 10): words go from dim to full ink in reading
 * order, scrubbed to scroll, from when the paragraph's top reaches 80% of the viewport
 * until its bottom reaches 45%. Reduced motion or no JavaScript: plain text at full ink.
 */
export function FillText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add({ reduce: media.reduce, motion: media.noReduce }, (context) => {
      if (context.conditions?.reduce) return;
      const split = SplitText.create(el, {
        type: "words",
        aria: "none",
        autoSplit: true,
        onSplit(self) {
          return gsap.fromTo(
            self.words,
            { opacity: DIM },
            {
              opacity: 1,
              duration: duration.fast,
              ease: ease.scrub,
              stagger: stagger.loose,
              scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: scrub.tight },
            },
          );
        },
      });
      return () => split.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <p ref={ref} className={className}>
      {text}
    </p>
  );
}
