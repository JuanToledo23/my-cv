import type { SiteContent } from "@/content/types";
import { container } from "./styles";

type Props = { footer: SiteContent["footer"]; switchLink: SiteContent["nav"]["switch"] };

export function Footer({ footer, switchLink }: Props) {
  const year = String(new Date().getFullYear());
  return (
    <footer className={container}>
      <div className="flex flex-col gap-3 border-t border-rule py-10 font-mono text-[13px] tracking-[0.02em] text-ink-3 sm:flex-row sm:items-center sm:justify-between">
        <p>
          {footer.copyright.replace("{year}", year)} · {footer.builtWith}
        </p>
        <a
          href={switchLink.href}
          hrefLang={switchLink.lang}
          className="link-line self-start font-medium text-accent hover:text-accent-ink sm:self-auto"
        >
          {switchLink.label}
          <span lang={switchLink.lang} className="sr-only">
            {" "}
            · {switchLink.srText}
          </span>
        </a>
      </div>
    </footer>
  );
}
