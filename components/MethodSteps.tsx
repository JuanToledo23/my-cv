import type { SiteContent } from "@/content/types";
import { PinnedSteps } from "./motion/PinnedSteps";
import { SectionHead } from "./SectionHead";
import { container, grid12 } from "./styles";

type Props = { method: SiteContent["method"]; number: number };

/**
 * How I work. From 1024 px, with motion, the head and steps pin and the steps change in
 * place (components/motion/PinnedSteps.tsx). Otherwise a plain vertical list.
 */
export function MethodSteps({ method, number }: Props) {
  return (
    <section id="method" aria-labelledby="method-title" className={container}>
      <div className="border-t border-rule pb-24 md:pb-32 lg:pb-40">
        <PinnedSteps className="flex flex-col pt-10 md:pt-14 data-pinned:min-h-[calc(100*var(--vh)-var(--header-height))] data-pinned:pb-12">
          <SectionHead id="method" number={number} label={method.label} title={method.title} intro={method.intro} />
          <div className={`${grid12} mt-16 md:mt-20`}>
            <div data-rail aria-hidden="true" className="relative lg:col-span-1 lg:col-start-3">
              <span className="absolute inset-y-0 right-0 w-px bg-rule" />
              <span data-progress className="absolute inset-y-0 right-0 w-px origin-top bg-accent" />
            </div>
            <ol data-steps className="lg:col-span-9 lg:col-start-4">
                {method.steps.map((step, i) => (
                <li
                    key={step.title}
                    data-step
                    className="grid grid-cols-[3.5rem_1fr] gap-x-4 border-t border-rule py-8 first:border-t-0 first:pt-0 md:grid-cols-[6rem_1fr] md:gap-x-6"
                  >
                    <span aria-hidden="true" className="font-mono text-[28px] leading-none text-accent md:text-[40px]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-[clamp(26px,3vw,40px)] leading-[1.08] tracking-[-0.025em]">{step.title}</h3>
                      <p className="mt-4 max-w-[52ch]">{step.text}</p>
                    </div>
                  </li>
                ))}
            </ol>
          </div>
        </PinnedSteps>
        <div className={`${grid12} mt-16 md:mt-20`}>
          <p className="max-w-measure border-l-2 border-accent pl-5 lg:col-span-7 lg:col-start-4">
            <strong className="font-semibold text-ink">{method.whyLabel}.</strong> {method.why}
          </p>
        </div>
      </div>
    </section>
  );
}
