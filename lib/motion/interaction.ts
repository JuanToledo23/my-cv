/**
 * Hover-driven effects that also work on touch (ported from the motion catalog):
 * - with a hover-capable pointer: pointer enter/leave, and keyboard focus mirrors hover;
 * - on touch devices: a tap toggles the effect, and the effect plays when the element
 *   enters the viewport.
 */
import { isTouch } from "./setup";

export interface HoverHandlers {
  enter: () => void;
  leave: () => void;
}

export interface HoverOptions {
  /** On touch, play when the element enters the viewport (default true). */
  playOnEnter?: boolean;
  /** Visible fraction that counts as "entered" on touch (default 0.6). */
  threshold?: number;
}

/** Wire hover, focus and touch behavior. Returns a cleanup function. */
export function onHoverOrTap(
  element: HTMLElement,
  { enter, leave }: HoverHandlers,
  { playOnEnter = true, threshold = 0.6 }: HoverOptions = {},
): () => void {
  const cleanups: Array<() => void> = [];
  let active = false;

  const setActive = (next: boolean): void => {
    if (next === active) return;
    active = next;
    if (active) enter();
    else leave();
  };

  const listen = <K extends keyof HTMLElementEventMap>(
    type: K,
    handler: (event: HTMLElementEventMap[K]) => void,
  ): void => {
    element.addEventListener(type, handler);
    cleanups.push(() => element.removeEventListener(type, handler));
  };

  // Keyboard focus mirrors hover on every device.
  listen("focusin", (event) => {
    if ((event.target as Element).matches(":focus-visible")) setActive(true);
  });
  listen("focusout", (event) => {
    if (!element.contains(event.relatedTarget as Node | null)) setActive(false);
  });

  if (isTouch()) {
    listen("click", () => setActive(!active));
    if (playOnEnter) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry) setActive(entry.isIntersecting);
        },
        { threshold },
      );
      observer.observe(element);
      cleanups.push(() => observer.disconnect());
    }
  } else {
    listen("pointerenter", (event) => {
      if (event.pointerType === "mouse" || event.pointerType === "pen") setActive(true);
    });
    listen("pointerleave", (event) => {
      if (event.pointerType === "mouse" || event.pointerType === "pen") setActive(false);
    });
  }

  return () => cleanups.forEach((fn) => fn());
}
