import { Reveal } from "./motion/Reveal";
import { grid12, label as labelClass } from "./styles";

type Props = { id: string; number: number; label: string; title: string; intro?: string };

/** Numbered section label in mono on the left, title (and intro) on the right. */
export function SectionHead({ id, number, label, title, intro }: Props) {
  return (
    <Reveal className={grid12}>
      <p data-reveal className="flex items-baseline gap-4 lg:col-span-3 lg:flex-col lg:gap-3">
        <span aria-hidden="true" className="font-mono text-numeral font-normal text-accent">
          {String(number).padStart(2, "0")}
        </span>
        <span className={labelClass}>{label}</span>
      </p>
      <div className="mt-6 lg:col-span-9 lg:mt-0">
        <h2 data-reveal id={`${id}-title`} className="max-w-[20ch] text-title">
          {title}
        </h2>
        {intro && (
          <p data-reveal className="mt-6 max-w-measure text-[19px] leading-relaxed md:text-[20px]">
            {intro}
          </p>
        )}
      </div>
    </Reveal>
  );
}
