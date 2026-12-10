import Image from "next/image";
import { Dotted } from "./Dotted";
import type { SiteContent, Story } from "@/content/types";
import { ExternalLink } from "./ExternalLink";
import { Depth } from "./motion/Depth";
import { FillText } from "./motion/FillText";
import { Reveal } from "./motion/Reveal";
import { Section } from "./Section";
import { grid12 } from "./styles";

type Props = { recognition: SiteContent["recognition"]; newTab: string; number: number };

function StoryBlock({ story, flip, newTab }: { story: Story; flip: boolean; newTab: string }) {
  const titleId = `${story.slug}-title`;
  return (
    <article id={story.slug} aria-labelledby={titleId}>
      <Reveal className={grid12}>
        <p data-reveal className="font-mono text-label uppercase text-accent lg:col-span-9">
          <Dotted text={story.tag} />
        </p>
        <h3 data-reveal id={titleId} className="mt-6 text-story lg:col-span-12">
          {story.title}
        </h3>
      </Reveal>
      <div className={`${grid12} mt-8 md:mt-10`}>
        <FillText
          text={story.statement}
          className="max-w-[30ch] font-display text-statement font-medium text-ink lg:col-span-9"
        />
      </div>

      <div className={`${grid12} mt-12 md:mt-16 lg:items-start`}>
        {story.image && (
          <Depth
            className={`lg:row-start-1 ${flip ? "lg:col-span-8 lg:col-start-5" : "lg:col-span-8 lg:col-start-1"}`}
          >
            <figure className="border border-rule bg-surface">
              <Image
                src={story.image.src}
                alt={story.image.alt}
                width={story.image.width}
                height={story.image.height}
                sizes="(min-width: 1320px) 808px, (min-width: 1024px) 62vw, 100vw"
                className="block h-auto w-full"
              />
            </figure>
          </Depth>
        )}
        <Reveal
          className={`mt-12 lg:row-start-1 lg:mt-0 ${
            story.image ? (flip ? "lg:col-span-4 lg:col-start-1" : "lg:col-span-4 lg:col-start-9") : "lg:col-span-8"
          }`}
        >
          <p data-reveal className="max-w-measure">
            {story.body}
          </p>
          <ul data-reveal className="mt-8 max-w-measure border-b border-rule">
            {story.facts.map((fact) => (
              <li key={fact} className="border-t border-rule py-3 text-meta text-ink-2">
                {fact}
              </li>
            ))}
          </ul>
          <ul data-reveal className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-meta font-medium">
            {story.links.map((link) => (
              <li key={link.href}>
                <ExternalLink href={link.href} label={link.label} newTab={newTab} />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </article>
  );
}

export function Recognition({ recognition, newTab, number }: Props) {
  return (
    <Section id="recognition" number={number} label={recognition.label} title={recognition.title}>
      <div className="grid gap-28 md:gap-36 lg:gap-44">
        {recognition.stories.map((story, i) => (
          <StoryBlock key={story.slug} story={story} flip={i % 2 === 1} newTab={newTab} />
        ))}
      </div>
    </Section>
  );
}
