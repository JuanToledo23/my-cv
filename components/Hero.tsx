import Image from "next/image";
import { Dotted } from "./Dotted";
import type { SiteContent } from "@/content/types";
import { Arrow } from "./Arrow";
import { HeroTitle } from "./motion/HeroTitle";
import { buttonPrimary, buttonSecondary, container, grid12 } from "./styles";

export function Hero({ hero }: { hero: SiteContent["hero"] }) {
  const { portrait } = hero;
  return (
    <section id="about" aria-labelledby="about-title" className={container}>
      <div className="pt-14 pb-16 md:pt-24 md:pb-20 lg:pt-28">
        <p className="flex items-center gap-3 font-mono text-label uppercase text-ink-2">
          <span aria-hidden="true" className="inline-block h-0.5 w-8 bg-warm" />
          <span>
            <Dotted text={hero.kicker} />
          </span>
        </p>
        <HeroTitle id="about-title" text={hero.h1} className="mt-8 max-w-[13ch] text-display md:mt-10" />

        <div className={`${grid12} mt-12 md:mt-16`}>
          {portrait && (
            <Image
              src={portrait.src}
              alt={portrait.alt}
              width={560}
              height={700}
              priority
              sizes="(min-width: 1024px) 300px, 240px"
              className="mb-10 h-auto w-full max-w-[240px] border border-rule lg:col-span-3 lg:mb-0 lg:max-w-none"
            />
          )}
          <div className="lg:col-span-6 lg:col-start-6">
            <p className="max-w-measure text-[19px] leading-relaxed text-ink-2 md:text-[21px]">{hero.lead}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={hero.primary.href} data-hover="primary" className={buttonPrimary}>
                <span data-fill aria-hidden="true" className="absolute inset-0 -z-10 origin-left bg-accent-ink" />
                {hero.primary.label}
                <Arrow down />
              </a>
              <a href={hero.secondary.href} download data-hover="secondary" className={buttonSecondary}>
                <span data-fill aria-hidden="true" className="absolute inset-0 -z-10 origin-bottom bg-accent-tint" />
                {hero.secondary.label}
              </a>
            </div>
          </div>
        </div>

        <ul
          aria-label={hero.factsLabel}
          className="mt-20 flex flex-col border-y border-rule md:mt-28 lg:flex-row lg:divide-x lg:divide-rule"
        >
          {hero.facts.map((fact, i) => (
            <li
              key={fact}
              className={`py-4 font-mono text-label uppercase text-ink-2 lg:flex-1 lg:px-6 lg:first:pl-0 lg:last:pr-0 ${
                i > 0 ? "border-t border-rule lg:border-t-0" : ""
              }`}
            >
              <Dotted text={fact} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
