import Image from "next/image";
import { Dotted } from "./Dotted";
import type { SiteContent } from "@/content/types";
import { CaseDetails } from "./CaseDetails";
import { ExternalLink } from "./ExternalLink";
import { Reveal } from "./motion/Reveal";
import { Section } from "./Section";
import { grid12, mono } from "./styles";

type Props = {
  projects: SiteContent["projects"];
  work: SiteContent["work"];
  newTab: string;
  number: number;
};

/** Own projects as a compact list of rows separated by rules. */
export function Projects({ projects, work, newTab, number }: Props) {
  return (
    <Section id="projects" number={number} label={projects.label} title={projects.title}>
      <Reveal as="ul" className="border-b border-rule">
        {projects.items.map((item) => (
          <li
            key={item.slug}
            id={item.slug}
            data-reveal
            className={`${grid12} border-t border-rule py-8 md:py-10`}
          >
            <p className="font-mono text-label uppercase text-ink-3 lg:col-span-2 lg:pt-2">{item.year}</p>
            <div className="mt-3 lg:col-span-6 lg:mt-0">
              <h3 className="max-w-[26ch] text-h3">{item.title}</h3>
              <p className="mt-3 max-w-measure">{item.summary}</p>
              {item.details && (
                <CaseDetails
                  details={item.details}
                  summary={work.detailsLabel}
                  labels={work.blockLabels}
                  className="mt-5"
                />
              )}
            </div>
            <div className="mt-5 lg:col-span-4 lg:mt-0 lg:pt-2">
              <p className={mono}>
                <span className="sr-only">{work.blockLabels.stack}: </span>
                <Dotted text={item.stack} />
              </p>
              {item.links && (
                <ul className="mt-3 grid gap-2 text-meta font-medium">
                  {item.links.map((link) => (
                    <li key={link.href} className="break-words">
                      <ExternalLink href={link.href} label={link.label} newTab={newTab} />
                    </li>
                  ))}
                </ul>
              )}
              {item.thumb && (
                <Image
                  src={item.thumb.src}
                  alt=""
                  width={item.thumb.width}
                  height={item.thumb.height}
                  sizes="(min-width: 1024px) 280px, 240px"
                  className="mt-6 h-auto w-full max-w-[280px] border border-rule"
                />
              )}
            </div>
          </li>
        ))}
      </Reveal>
      <p className={`mt-10 ${grid12}`}>
        <span className="max-w-measure text-meta text-ink-3 lg:col-span-8 lg:col-start-3">{projects.others}</span>
      </p>
    </Section>
  );
}
