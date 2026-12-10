/**
 * Global motion setup, ported from the motion catalog and adapted to a React page that
 * mounts and unmounts:
 * - registers ScrollTrigger once (SplitText is registered by the components that use it);
 * - runs Lenis smooth scrolling on the GSAP ticker, feeding ScrollTrigger;
 * - disables Lenis entirely under prefers-reduced-motion and reacts to changes;
 * - recalculates scroll positions after fonts and images load and on content resize;
 * - scrolls in-page anchor links through Lenis, below the sticky header
 *   (html scroll-padding-top, which Lenis reads too);
 * - lands deep links (`/#work`, the locale switch) once fonts, images and pins settle.
 *
 * Nothing here touches `window` at import time, so client components can import it
 * during server rendering. `initMotion()` returns a teardown that removes every
 * listener, destroys Lenis and kills every ScrollTrigger.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { lenis as lenisTokens, media } from "./tokens";

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

let lenis: Lenis | null = null;
let refreshTimer: number | undefined;
let lastContentHeight = 0;
/** The element last focused with the Tab key, and when. */
let tabFocus: { element: HTMLElement; at: number } | null = null;
/** Teardown of the active `initMotion()` call, if any. */
let teardown: (() => void) | null = null;

/** True when the visitor asked for reduced motion. Safe to call on the server. */
export function prefersReducedMotion(): boolean {
  return typeof window === "undefined" || window.matchMedia(media.reduce).matches;
}

/** True when the primary input cannot hover (phones, most tablets). */
export function isTouch(): boolean {
  return typeof window !== "undefined" && window.matchMedia(media.touch).matches;
}

/** The active Lenis instance, or null under reduced motion. */
export function getLenis(): Lenis | null {
  return lenis;
}

/** Selector of the sticky header; its height is the offset for pins. */
export const HEADER_SELECTOR = "[data-site-header]";

/** Bottom edge of the sticky header in px. */
export function headerBottom(): number {
  return document.querySelector<HTMLElement>(HEADER_SELECTOR)?.offsetHeight ?? 0;
}

function onTick(time: number): void {
  // The GSAP ticker reports seconds; Lenis expects milliseconds.
  lenis?.raf(time * 1000);
}

function enableSmoothScroll(): void {
  if (lenis) return;
  lenis = new Lenis({
    lerp: lenisTokens.lerp,
    wheelMultiplier: lenisTokens.wheelMultiplier,
    smoothWheel: true,
    // Touch keeps the device's native scrolling and momentum.
    syncTouch: false,
    autoRaf: false,
    autoResize: true,
    // Anchor links are handled below so focus moves with the scroll.
    anchors: false,
  });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(onTick);
  document.documentElement.dataset.smoothScroll = "on";
}

function disableSmoothScroll(): void {
  gsap.ticker.remove(onTick);
  lenis?.destroy();
  lenis = null;
  document.documentElement.dataset.smoothScroll = "off";
}

function applyMotionPreference(): void {
  const reduced = prefersReducedMotion();
  document.documentElement.dataset.motion = reduced ? "reduced" : "full";
  if (reduced) disableSmoothScroll();
  else enableSmoothScroll();
}

/**
 * Recalculate Lenis dimensions and every ScrollTrigger once the page settles.
 * Debounced so a burst of image loads causes a single refresh.
 */
export function scheduleRefresh(delay = 150): void {
  window.clearTimeout(refreshTimer);
  refreshTimer = window.setTimeout(() => {
    lenis?.resize();
    ScrollTrigger.refresh();
    lastContentHeight = document.body.scrollHeight;
    keepTabFocusInView();
  }, delay);
}

/**
 * When a pin mounts, its pin distance can push a control focused with Tab off screen.
 * After a refresh, a control focused with Tab in the last two seconds that is now out
 * of view is scrolled back to the middle of the viewport.
 */
function keepTabFocusInView(): void {
  if (!tabFocus || performance.now() - tabFocus.at > 2000) return;
  const { element } = tabFocus;
  if (document.activeElement !== element || lenis?.isScrolling === "smooth") return;
  const rect = element.getBoundingClientRect();
  if (rect.top >= headerBottom() && rect.bottom <= window.innerHeight) return;
  element.scrollIntoView({ block: "center" });
}

type Cleanup = () => void;

function listen<K extends keyof DocumentEventMap>(
  target: Document,
  type: K,
  handler: (event: DocumentEventMap[K]) => void,
  options?: AddEventListenerOptions | boolean,
): Cleanup;
function listen<K extends keyof WindowEventMap>(
  target: Window,
  type: K,
  handler: (event: WindowEventMap[K]) => void,
  options?: AddEventListenerOptions | boolean,
): Cleanup;
function listen(
  target: Document | Window,
  type: string,
  handler: (event: Event) => void,
  options?: AddEventListenerOptions | boolean,
): Cleanup {
  target.addEventListener(type, handler, options);
  return () => target.removeEventListener(type, handler, options);
}

function watchTabFocus(): Cleanup {
  let tabAt = Number.NEGATIVE_INFINITY;
  const offKey = listen(document, "keydown", (event) => {
    if (event.key === "Tab") tabAt = performance.now();
  });
  const offFocus = listen(document, "focusin", (event) => {
    const now = performance.now();
    tabFocus =
      now - tabAt < 200 && event.target instanceof HTMLElement ? { element: event.target, at: now } : null;
  });
  return () => {
    offKey();
    offFocus();
    tabFocus = null;
  };
}

function watchLayout(): Cleanup {
  let alive = true;
  // Fonts change line breaks and therefore every trigger position.
  void document.fonts.ready.then(() => alive && scheduleRefresh(0));

  // Images: `load` does not bubble, so listen in the capture phase.
  const offLoad = listen(
    document,
    "load",
    (event) => {
      if (event.target instanceof HTMLImageElement) scheduleRefresh();
    },
    true,
  );

  // Content height changes that are not window resizes (late layout, <details> opening).
  const observer = new ResizeObserver(() => {
    const height = document.body.scrollHeight;
    if (Math.abs(height - lastContentHeight) > 1) {
      lastContentHeight = height;
      scheduleRefresh();
    }
  });
  observer.observe(document.body);

  return () => {
    alive = false;
    offLoad();
    observer.disconnect();
    window.clearTimeout(refreshTimer);
  };
}

/** html scroll-padding-top in px: the space kept free under the sticky header. */
function scrollPadding(): number {
  return parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
}

/** Scroll to an element below the sticky header, then move focus to it. */
export function scrollToTarget(target: HTMLElement): void {
  if (lenis) {
    // A pin above the target adds its pin distance once it is measured, which moves the
    // target. While the scroll runs, re-aim whenever the target's position in the page
    // changes; stop once the scroll has been idle for half a second, or after six seconds.
    const smooth = lenis;
    const pageTop = (): number => target.getBoundingClientRect().top + window.scrollY;
    let aimed = pageTop();
    const started = performance.now();
    let idleFrames = 0;
    // The destination comes from the DOM, not from Lenis's own scroll value, which can
    // drift from window.scrollY after a previous programmatic scroll.
    const aim = (): void => smooth.scrollTo(Math.max(0, pageTop() - scrollPadding()));
    const check = (): void => {
      const now = pageTop();
      if (Math.abs(now - aimed) > 1) {
        aimed = now;
        // Lenis clamps to its cached scroll limit; the page has just grown.
        smooth.resize();
        aim();
      }
      idleFrames = smooth.isScrolling ? 0 : idleFrames + 1;
      if (idleFrames > 30 || performance.now() - started > 6000 || lenis !== smooth) gsap.ticker.remove(check);
    };
    aim();
    gsap.ticker.add(check);
  } else {
    // scroll-padding-top on html keeps the target below the header.
    target.scrollIntoView({ block: "start" });
  }
  if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
}

function handleAnchorClicks(): Cleanup {
  return listen(document, "click", (event) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link) return;
    const id = decodeURIComponent(link.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    if (!target) return;
    event.preventDefault();
    history.pushState(null, "", `#${id}`);
    scrollToTarget(target);
  });
}

/** The element named by the URL fragment, if any. */
function hashTarget(): HTMLElement | null {
  let id: string;
  try {
    id = decodeURIComponent(window.location.hash.slice(1));
  } catch {
    return null;
  }
  return id ? document.getElementById(id) : null;
}

/** Jump to an element with no animation, below the header (scroll-padding-top). */
function jumpTo(target: HTMLElement): void {
  if (lenis) {
    lenis.resize();
    const y = target.getBoundingClientRect().top + window.scrollY - scrollPadding();
    lenis.scrollTo(Math.max(0, y), { immediate: true, force: true });
  } else {
    target.scrollIntoView({ block: "start" });
  }
}

const USER_SCROLL_EVENTS = ["wheel", "touchstart", "keydown", "pointerdown"] as const;

/**
 * Deep links (`/#work`, and the locale switch, which keeps the fragment). The browser's
 * own jump happens before fonts and images load and before ScrollTrigger adds pin
 * distance, so it can land in the wrong place. Once everything has loaded and
 * ScrollTrigger has refreshed, jump to the target again, instantly. For the next two
 * seconds any further refresh re-aims, until the visitor scrolls or presses a key.
 */
function handleHashLinks(): Cleanup {
  const pending: Cleanup[] = [];
  let alive = true;

  const landOnHash = (): void => {
    const target = hashTarget();
    if (!target || !alive) return;
    lenis?.resize();
    ScrollTrigger.refresh();
    jumpTo(target);

    const until = performance.now() + 2000;
    const stop = (): void => {
      ScrollTrigger.removeEventListener("refresh", reaim);
      for (const type of USER_SCROLL_EVENTS) window.removeEventListener(type, stop, true);
    };
    const reaim = (): void => {
      if (performance.now() > until || hashTarget() !== target) {
        stop();
        return;
      }
      if (Math.abs(target.getBoundingClientRect().top - scrollPadding()) > 1) jumpTo(target);
    };
    ScrollTrigger.addEventListener("refresh", reaim);
    for (const type of USER_SCROLL_EVENTS) window.addEventListener(type, stop, { capture: true, passive: true });
    pending.push(stop);
  };

  const loaded = new Promise<void>((resolve) => {
    if (document.readyState === "complete") resolve();
    else window.addEventListener("load", () => resolve(), { once: true });
  });
  if (hashTarget()) void Promise.all([loaded, document.fonts.ready]).then(landOnHash);
  const offHash = listen(window, "hashchange", landOnHash);

  return () => {
    alive = false;
    offHash();
    pending.forEach((fn) => fn());
  };
}

/**
 * Initialize global motion once per page. Returns a teardown that removes listeners,
 * destroys Lenis and kills every ScrollTrigger (used on unmount and locale change).
 */
export function initMotion(): () => void {
  if (teardown) return teardown;

  ScrollTrigger.config({
    // Phone address bars resize the viewport while scrolling; ignore those.
    ignoreMobileResize: true,
  });
  // Lenis drives scrolling from the ticker, so GSAP must not skip frames to catch up.
  gsap.ticker.lagSmoothing(0);

  applyMotionPreference();
  const reduceQuery = window.matchMedia(media.reduce);
  const onPreference = (): void => {
    applyMotionPreference();
    scheduleRefresh(0);
  };
  reduceQuery.addEventListener("change", onPreference);

  const cleanups = [watchLayout(), watchTabFocus(), handleAnchorClicks(), handleHashLinks()];

  const stop = (): void => {
    reduceQuery.removeEventListener("change", onPreference);
    cleanups.forEach((fn) => fn());
    disableSmoothScroll();
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    gsap.ticker.lagSmoothing(500, 33);
    teardown = null;
  };
  teardown = stop;
  return stop;
}
