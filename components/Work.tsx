import { Dotted } from "./Dotted";
import type { ProductionCase, SiteContent } from "@/content/types";
import { CaseDetails } from "./CaseDetails";
import { CountDown } from "./motion/CountDown";
import { Reveal } from "./motion/Reveal";
import { Section } from "./Section";
import { grid12, label, mono } from "./styles";

type Props = { work: SiteContent["work"]; number: number };

function Figure({ figure }: { figure: NonNullable<ProductionCase["figure"]> }) {
  const text = `${figure.from} → ${figure.to} ${figure.unit}`;
  return (
    <p className="font-display text-figure font-semibold text-ink">
      <span aria-hidden="true" className="inline-flex items-baseline whitespace-nowrap">
        {figure.from}
        <span className="mx-[0.14em] font-medium text-warm">→</span>
        <CountDown
          from={figure.from}
          to={figure.to}
          suffix={
            <span className="ml-[0.12em] text-[0.32em] font-medium tracking-[-0.01em] text-ink-2">{figure.unit}</span>
          }
        />
      </span>
      <span className="sr-only">{text}</span>
    </p>
  );
}

function CaseBlock({ item, work }: { item: ProductionCase; work: SiteContent["work"] }) {
  const titleId = `${item.slug}-title`;
  return (
    <article id={item.slug} aria-labelledby={titleId} className="border-t border-rule pt-8 md:pt-10">
      <Reveal className={grid12}>
        <div data-reveal className="lg:col-span-4">
          {item.title ? (
            <>
              <p className={label}>
                <Dotted text={item.meta} />
              </p>
              <h3 id={titleId} className="mt-4 text-h3 lg:max-w-[16ch]">
                {item.title}
              </h3>
            </>
          ) : (
            <h3 id={titleId} className="font-mono text-label font-normal uppercase tracking-[0.12em] text-ink-3">
              <Dotted text={item.meta} />
            </h3>
          )}
        </div>
        <div className="mt-8 lg:col-span-8 lg:mt-0">
          {item.figure && (
            <div data-reveal className="mb-10">
              <Figure figure={item.figure} />
            </div>
          )}
          <p data-reveal className="max-w-[34ch] font-display text-statement font-medium text-ink">
            {item.statement}
          </p>
          {item.facts && (
            <ul data-reveal className="mt-10 grid max-w-measure border-b border-rule">
              {item.facts.map((fact) => (
                <li key={fact} className="border-t border-rule py-3 text-meta text-ink-2">
                  {fact}
                </li>
              ))}
            </ul>
          )}
          {item.details && (
            <div data-reveal className="mt-8">
              <CaseDetails details={item.details} summary={work.detailsLabel} labels={work.blockLabels} />
            </div>
          )}
          <p data-reveal className={`mt-8 ${mono}`}>
            <span className="sr-only">{work.blockLabels.stack}: </span>
            <Dotted text={item.stack} />
          </p>
        </div>
      </Reveal>
    </article>
  );
}

export function Work({ work, number }: Props) {
  return (
    <Section id="work" number={number} label={work.label} title={work.title}>
      <div className="grid gap-24 md:gap-32">
        {work.cases.map((item) => (
          <CaseBlock key={item.slug} item={item} work={work} />
        ))}
      </div>
    </Section>
  );
}
