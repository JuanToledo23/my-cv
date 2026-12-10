import { content } from "@/content";
import type { Locale } from "@/content/types";
import { jsonLdString, personJsonLd } from "@/lib/jsonld";
import { Contact } from "./Contact";
import { Footer } from "./Footer";
import { Hero } from "./Hero";
import { MethodSteps } from "./MethodSteps";
import { HoverStates } from "./motion/HoverStates";
import { MotionRoot } from "./motion/MotionRoot";
import { Projects } from "./Projects";
import { Recognition } from "./Recognition";
import { Timeline } from "./Timeline";
import { TopBar } from "./TopBar";
import { Work } from "./Work";

export function SitePage({ locale }: { locale: Locale }) {
  const c = content[locale];
  const newTab = c.nav.newTab;
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(personJsonLd(locale)) }}
      />
      <TopBar nav={c.nav} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero hero={c.hero} />
        <Recognition recognition={c.recognition} newTab={newTab} number={1} />
        <Work work={c.work} number={2} />
        <Projects projects={c.projects} work={c.work} newTab={newTab} number={3} />
        <MethodSteps method={c.method} number={4} />
        <Timeline experience={c.experience} number={5} />
        <Contact contact={c.contact} newTab={newTab} number={6} />
      </main>
      <Footer footer={c.footer} switchLink={c.nav.switch} />
      <MotionRoot />
      <HoverStates />
    </>
  );
}
