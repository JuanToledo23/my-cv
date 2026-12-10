import type { CaseDetails as Details, SiteContent } from "@/content/types";
import { label } from "./styles";

type Props = {
  details: Details;
  summary: string;
  labels: SiteContent["work"]["blockLabels"];
  className?: string;
};

/** Problem / built / time / result inside a native <details>. */
export function CaseDetails({ details, summary, labels, className }: Props) {
  const blocks = [
    { key: "problem", label: labels.problem, text: details.problem },
    { key: "built", label: labels.built, text: details.built },
    { key: "time", label: labels.time, text: details.time },
    { key: "result", label: labels.result, text: details.result },
  ];
  return (
    <details className={`group ${className ?? ""}`}>
      <summary className="inline-flex items-center gap-2 py-1 font-mono text-label uppercase text-accent hover:text-accent-ink">
        {summary}
        <span data-summary-icon aria-hidden="true" className="inline-block w-3 text-center text-[14px] leading-none" />
      </summary>
      <dl className="mt-4 grid max-w-measure gap-5 border-l border-rule pl-5">
        {blocks.map((b) => (
          <div key={b.key}>
            <dt className={label}>{b.label}</dt>
            <dd className="mt-1 text-meta text-ink-2">{b.text}</dd>
          </div>
        ))}
      </dl>
    </details>
  );
}
