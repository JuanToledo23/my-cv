import { SectionHead } from "./SectionHead";
import { container } from "./styles";

type Props = {
  id: string;
  number: number;
  label: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
};

/** A page section: thin rule on top, numbered head, generous space below. */
export function Section({ id, number, label, title, intro, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={container}>
      <div className="border-t border-rule pt-10 pb-24 md:pt-14 md:pb-32 lg:pb-40">
        <SectionHead id={id} number={number} label={label} title={title} intro={intro} />
        <div className="mt-16 md:mt-20 lg:mt-24">{children}</div>
      </div>
    </section>
  );
}
