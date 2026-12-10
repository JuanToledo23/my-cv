import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { bricolage, inter, jetbrainsMono } from "@/app/fonts";
import type { Locale } from "@/content/types";
import "@/app/globals.css";

// Runs before first paint: marks that scripts run and motion is allowed, so CSS can hold
// the hero title back for its reveal (with a CSS fallback that shows it after 1.2 s).
const motionFlag = `try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("js-motion")}catch(e){}`;

export function HtmlShell({ lang, children }: { lang: Locale; children: React.ReactNode }) {
  return (
    <html
      lang={lang}
      className={`${inter.variable} ${bricolage.variable} ${jetbrainsMono.variable}`}
      // The inline script and the motion layer add a class and data attributes to <html>.
      suppressHydrationWarning
    >
      <body>
        {/* First in <body>: runs before any content is parsed or painted. */}
        <script dangerouslySetInnerHTML={{ __html: motionFlag }} />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
