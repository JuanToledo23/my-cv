import type { SiteContent } from "@/content/types";
import { NavControls } from "./NavControls";
import { container } from "./styles";

export function TopBar({ nav }: { nav: SiteContent["nav"] }) {
  return (
    <header data-site-header className="sticky top-0 z-20 border-b border-rule bg-paper">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-30 focus:bg-surface focus:px-3 focus:py-2 focus:text-meta focus:text-ink"
      >
        {nav.skipToContent}
      </a>
      <div className={`${container} flex h-(--header-height) items-center justify-between gap-6`}>
        <a href="#about" className="font-display text-[19px] font-semibold tracking-[-0.02em] text-ink">
          {nav.home}
        </a>
        <nav aria-label={nav.menu} className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {nav.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="link-line link-quiet text-meta text-ink-2 hover:text-ink">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <NavControls nav={nav} />
      </div>
    </header>
  );
}
