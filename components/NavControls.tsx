"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { SiteContent } from "@/content/types";
import { container } from "./styles";

// Locale switch (keeps the current #anchor) and the mobile menu.
export function NavControls({ nav }: { nav: SiteContent["nav"] }) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    // Escape closes and returns focus to the button.
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    // A press outside the menu and its button closes it.
    const onPointer = (e: PointerEvent) => {
      const target = e.target as Node;
      if (menuRef.current?.contains(target) || buttonRef.current?.contains(target)) return;
      setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  function switchLocale(e: React.MouseEvent<HTMLAnchorElement>) {
    if (!window.location.hash) return;
    e.preventDefault();
    window.location.assign(nav.switch.href + window.location.hash);
  }

  return (
    <div className="flex items-center gap-3">
      <a
        href={nav.switch.href}
        hrefLang={nav.switch.lang}
        onClick={switchLocale}
        className="link-line link-quiet px-1 py-1.5 font-mono text-[13px] font-medium tracking-[0.08em] text-accent hover:text-accent-ink"
      >
        {nav.switch.label}
        <span lang={nav.switch.lang} className="sr-only">
          {" "}
          · {nav.switch.srText}
        </span>
      </a>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
        className="border border-ink-3 px-3 py-1.5 font-mono text-[13px] uppercase tracking-[0.08em] text-ink hover:border-ink lg:hidden"
      >
        {nav.menu}
      </button>
      <nav
        ref={menuRef}
        id={menuId}
        aria-label={nav.menu}
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-rule bg-paper lg:hidden"
      >
        <ul className={`${container} py-3`}>
          {nav.links.map((link, i) => (
            <li key={link.href} className={i > 0 ? "border-t border-rule" : ""}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 py-4 font-display text-[22px] font-semibold tracking-[-0.02em] text-ink"
              >
                <span aria-hidden="true" className="font-mono text-label text-ink-3">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
