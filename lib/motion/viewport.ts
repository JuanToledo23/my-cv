/**
 * Stable viewport height for blocks sized from it (ported from the motion catalog).
 *
 * CSS sizes those blocks (the pinned How I work panel) with `--vh`, one percent of the
 * large viewport height (`1lvh`), which real phone browsers keep constant while their toolbars show and hide. Some
 * in-app browsers resize the whole web view instead, which changes every viewport unit.
 * On touch devices this module therefore replaces `--vh` with its current value in px
 * (the same length, so nothing moves) and only measures it again when the viewport
 * width changes (rotation, split view). Pointer devices keep the CSS unit, so resizing
 * a desktop window still resizes those blocks.
 */
import { media } from "./tokens";

/** One percent of the large viewport height, in px, read from the CSS unit. */
function measure(): number {
  const root = document.documentElement;
  root.style.removeProperty("--vh");
  const probe = document.createElement("div");
  probe.style.cssText =
    "position:absolute;top:0;left:0;width:0;height:calc(100 * var(--vh));visibility:hidden;pointer-events:none";
  document.body.append(probe);
  const height = probe.getBoundingClientRect().height;
  probe.remove();
  return height / 100;
}

/** Hold `--vh` on touch devices. Returns a cleanup that restores the CSS unit. */
export function holdViewportHeight(): () => void {
  if (!window.matchMedia(media.touch).matches) return () => {};
  const root = document.documentElement;
  let width = window.innerWidth;
  const hold = (): void => {
    root.style.setProperty("--vh", `${measure()}px`);
  };
  const onResize = (): void => {
    if (window.innerWidth === width) return;
    width = window.innerWidth;
    hold();
  };
  hold();
  window.addEventListener("resize", onResize);
  return () => {
    window.removeEventListener("resize", onResize);
    root.style.removeProperty("--vh");
  };
}
