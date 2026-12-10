// Shared class lists, so layout, labels and links look the same everywhere.

/** Page container: 20 px gutter on phones, wider from tablet. */
export const container = "mx-auto w-full max-w-page px-5 sm:px-8 lg:px-12";

/** 12-column grid from lg; a single column below. */
export const grid12 = "lg:grid lg:grid-cols-12 lg:gap-x-8";

/** Small uppercase mono label. */
export const label = "font-mono text-label uppercase text-ink-3";

/** Mono data line (stack, meta). */
export const mono = "font-mono text-[13px] leading-relaxed tracking-[0.02em] text-ink-3";

/** Inline text link with a growing underline. */
export const textLink = "link-line text-accent hover:text-accent-ink";

const buttonBase =
  "btn relative isolate inline-flex items-center justify-center gap-2.5 overflow-hidden px-5 py-3 text-meta font-semibold";

export const buttonPrimary = `${buttonBase} btn-primary bg-accent text-paper`;

export const buttonSecondary = `${buttonBase} btn-secondary border border-ink text-ink`;
