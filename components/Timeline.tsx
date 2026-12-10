import type { SiteContent } from "@/content/types";
import { Reveal } from "./motion/Reveal";
import { Section } from "./Section";
import { grid12, label } from "./styles";

type Props = { experience: SiteContent["experience"]; number: number };

export function Timeline({ experience, number }: Props) {
  return (
    <Section id="experience" number={number} label={experience.label} title={experience.title}>
      <Reveal as="ol" className="border-b border-rule">
        {experience.items.map((item) => (
          <li key={item.role} data-reveal className={`${grid12} border-t border-rule py-8 md:py-10`}>
            <p className="font-mono text-label uppercase text-ink-3 lg:col-span-3 lg:pt-1.5">{item.dates}</p>
            <div className="mt-3 lg:col-span-9 lg:mt-0">
              <h3 className={item.compact ? "font-sans text-body font-semibold tracking-normal" : "max-w-[30ch] text-h3"}>
                {item.role}
              </h3>
              <p className={`mt-3 max-w-measure ${item.compact ? "text-meta" : ""}`}>{item.text}</p>
            </div>
          </li>
        ))}
      </Reveal>
      <Reveal className={`${grid12} mt-12 md:mt-16`}>
        <p data-reveal className={`${label} lg:col-span-3 lg:pt-0.5`}>
          {experience.educationLabel}
        </p>
        <div data-reveal className="mt-3 lg:col-span-9 lg:mt-0">
          <p className="max-w-measure text-meta text-ink-2">{experience.education}</p>
          <p className="mt-4 max-w-measure text-meta text-ink-2">{experience.certifications}</p>
        </div>
      </Reveal>
    </Section>
  );
}
