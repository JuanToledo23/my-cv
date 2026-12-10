import { textLink } from "./styles";

/** A link that opens in a new tab, with a small arrow and a screen-reader note. */
export function ExternalLink({
  href,
  label,
  newTab,
  className,
}: {
  href: string;
  label: string;
  newTab: string;
  className?: string;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${textLink} ${className ?? ""}`}>
      {label}
      <svg
        data-arrow
        aria-hidden="true"
        viewBox="0 0 12 12"
        className="ml-1 inline-block size-[0.7em] align-baseline"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M3 9 9 3M4 3h5v5" />
      </svg>
      <span className="sr-only"> ({newTab})</span>
    </a>
  );
}
