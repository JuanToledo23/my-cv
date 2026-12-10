"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/motion/setup";
import { depth, ease, media, scrub } from "@/lib/motion/tokens";

/**
 * Depth movement (catalog example 09): the wrapped screenshot drifts against the text
 * column while the block crosses the viewport, scrubbed, from plus half its travel to
 * minus half. Travel is 8% of its height on desktop and 6% on phones. Reduced motion:
 * no transform.
 */
export function Depth({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia(el);
    mm.add({ reduce: media.reduce, motion: media.noReduce, phone: media.phone }, (context) => {
      if (context.conditions?.reduce) return;
      const travel = (context.conditions?.phone ? depth.phone : depth.desktop) * 100;
      gsap.fromTo(
        el,
        { yPercent: travel / 2 },
        {
          yPercent: -travel / 2,
          ease: ease.scrub,
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: scrub.base },
        },
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
