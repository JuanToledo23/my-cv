"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/motion/setup";
import { duration, ease, media, stagger, travel } from "@/lib/motion/tokens";

type Props = {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "ul" | "ol";
};

/**
 * Staggered reveal on enter (catalog example 01). Animates the `[data-reveal]` elements
 * inside, or the wrapper itself when there are none, from lower and transparent to rest,
 * once, when they reach 85% of the viewport height. Anything already on screen when the
 * page loads is left alone, so nothing that is visible ever disappears. Reduced motion
 * or no JavaScript: everything stays visible and still.
 */
export function Reveal({ children, className, as = "div" }: Props) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const mm = gsap.matchMedia(root);
    mm.add({ reduce: media.reduce, motion: media.noReduce, phone: media.phone }, (context) => {
      if (context.conditions?.reduce) return;
      const found = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
      const items = (found.length ? found : [root]).filter(
        (el) => el.getBoundingClientRect().top > window.innerHeight * 0.92,
      );
      if (!items.length) return;
      const distance = context.conditions?.phone ? travel.short : travel.base;
      gsap.set(items, { opacity: 0, y: distance });
      ScrollTrigger.batch(items, {
        start: "top 85%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: duration.slow,
            ease: ease.enter,
            stagger: stagger.base,
            overwrite: true,
          }),
      });
    });
    return () => mm.revert();
  }, []);

  const Tag = as as "div";
  return (
    <Tag ref={ref as React.RefObject<HTMLDivElement>} className={className}>
      {children}
    </Tag>
  );
}
