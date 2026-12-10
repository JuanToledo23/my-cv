"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap, headerBottom, ScrollTrigger } from "@/lib/motion/setup";
import { duration, ease, media, scrub, stagger, travel } from "@/lib/motion/tokens";

/** Incoming rise in px (catalog value, inside the 24–48 px entrance range). */
const RISE = 32;
/** Pin distance per step, as a share of the viewport height. */
const PER_STEP = 70;

/**
 * Pinned steps (catalog example 07), from 1024 px wide. The panel pins below the sticky
 * header; scrolling through the pin distance moves through the steps, one at a time,
 * in the same place: the outgoing step fades up and out, the incoming one rises in. A
 * rule beside the steps fills with progress (scrubbed). Every change targets the step
 * that matches the scroll position, so fast scrolling always lands on the right one.
 *
 * Expects, inside: `[data-steps]` holding `[data-step]` items and an optional
 * `[data-progress]`. Below 1024 px the steps are a vertical list whose items rise in as
 * they enter; under reduced motion and without JavaScript, a plain vertical list (the
 * `data-pinned` attribute is never set).
 */
export function PinnedSteps({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const panel = ref.current;
    if (!panel) return;
    const mm = gsap.matchMedia(panel);
    mm.add({ pin: media.pin, reduce: media.reduce, motion: media.noReduce }, (context) => {
      if (context.conditions?.reduce) return;
      const steps = Array.from(panel.querySelectorAll<HTMLElement>("[data-step]"));
      if (steps.length < 2) return;

      if (!context.conditions?.pin) {
        // Below 1024 px: each step below the fold rises in once as it enters.
        const below = steps.filter((step) => step.getBoundingClientRect().top > window.innerHeight * 0.92);
        if (!below.length) return;
        gsap.set(below, { opacity: 0, y: RISE });
        ScrollTrigger.batch(below, {
          start: "top 85%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { opacity: 1, y: 0, duration: duration.slow, ease: ease.enter, stagger: stagger.base }),
        });
        return;
      }

      const fill = panel.querySelector<HTMLElement>("[data-progress]");

      panel.dataset.pinned = "";
      let current = -1;
      const indexFor = (progress: number) => Math.min(steps.length - 1, Math.floor(progress * steps.length));

      const showNow = (index: number) => {
        gsap.killTweensOf(steps);
        steps.forEach((step, i) => gsap.set(step, { opacity: i === index ? 1 : 0, y: 0 }));
        current = index;
      };

      const go = (index: number) => {
        if (index === current) return;
        current = index;
        steps.forEach((step, i) => {
          if (i === index) return;
          gsap.killTweensOf(step);
          if (Number(gsap.getProperty(step, "opacity")) > 0) {
            gsap.to(step, {
              opacity: 0,
              y: -travel.short,
              duration: duration.fast,
              ease: ease.exit,
              onComplete: () => {
                gsap.set(step, { y: 0 });
              },
            });
          } else {
            gsap.set(step, { y: 0 });
          }
        });
        const step = steps[index]!;
        gsap.killTweensOf(step);
        if (Number(gsap.getProperty(step, "opacity")) === 0) gsap.set(step, { y: RISE });
        // Starts as the outgoing step finishes, so the two never overlap.
        gsap.to(step, { opacity: 1, y: 0, duration: duration.slow, ease: ease.enter, delay: duration.fast });
      };

      const end = `+=${PER_STEP * steps.length}%`;
      const pin = ScrollTrigger.create({
        trigger: panel,
        start: () => `top ${headerBottom()}px`,
        end,
        pin: true,
        pinType: "transform",
        invalidateOnRefresh: true,
        onUpdate: (self) => go(indexFor(self.progress)),
      });
      if (fill) {
        gsap.fromTo(
          fill,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: ease.scrub,
            scrollTrigger: {
              trigger: panel,
              start: () => `top ${headerBottom()}px`,
              end,
              scrub: scrub.base,
              invalidateOnRefresh: true,
            },
          },
        );
      }
      showNow(indexFor(pin.progress));

      return () => {
        gsap.killTweensOf(steps);
        gsap.set(steps, { clearProps: "opacity,transform" });
        delete panel.dataset.pinned;
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
