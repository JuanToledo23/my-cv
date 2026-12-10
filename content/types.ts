export type Locale = "en" | "es";

export type Link = { label: string; href: string };
export type Media = { src: string; alt: string };
/** A raster image with its intrinsic size, for next/image. */
export type Shot = Media & { width: number; height: number };

/** Problem / built / time / result text shown inside a <details>. */
export type CaseDetails = {
  problem: string;
  built: string;
  time: string;
  result: string;
};

/** A feature story in the Recognition section. */
export type Story = {
  slug: string;
  tag: string;
  title: string;
  /** One plain-language sentence, set large (fills with ink on scroll). */
  statement: string;
  body: string;
  facts: string[];
  links: Link[];
  image?: Shot;
};

/** A production system: private, so it is shown typographically. */
export type ProductionCase = {
  slug: string;
  /** When absent, the meta line is the heading. */
  title?: string;
  meta: string;
  statement: string;
  /** A figure that counts from `from` to `to` (e.g. 30 → 8 min). */
  figure?: { from: number; to: number; unit: string };
  facts?: string[];
  details?: CaseDetails;
  stack: string;
};

/** A row in the own-projects list. */
export type Project = {
  slug: string;
  title: string;
  year: string;
  summary: string;
  stack: string;
  links?: Link[];
  details?: CaseDetails;
  /** Small decorative thumbnail; the row text already describes it. */
  thumb?: Omit<Shot, "alt">;
};

export type InquiryType = "senior" | "product" | "other";

export type SiteContent = {
  locale: Locale;
  meta: {
    title: string;
    description: string;
    /** Route path for this locale, e.g. "/" or "/es". */
    path: string;
    /** OpenGraph locale, e.g. "en_US". */
    ogLocale: string;
    /** Second line of the generated share image. */
    ogTagline: string;
    ogAlt: string;
    /** JSON-LD Person fields that change per language. */
    jobTitle: string;
    locality: string;
  };
  nav: {
    home: string;
    skipToContent: string;
    menu: string;
    /** Screen-reader note on links that open in a new tab. */
    newTab: string;
    links: Link[];
    /** Link to the same page in the other locale. */
    switch: Link & { lang: Locale; srText: string };
  };
  hero: {
    kicker: string;
    h1: string;
    lead: string;
    primary: Link;
    secondary: Link;
    /** Three short facts shown on one quiet line under the buttons. */
    facts: string[];
    factsLabel: string;
    portrait?: Media;
  };
  recognition: {
    label: string;
    title: string;
    stories: Story[];
  };
  work: {
    label: string;
    title: string;
    /** Summary text of the native <details> elements. */
    detailsLabel: string;
    blockLabels: { problem: string; built: string; time: string; result: string; stack: string };
    cases: ProductionCase[];
  };
  projects: {
    label: string;
    title: string;
    items: Project[];
    others: string;
  };
  method: {
    label: string;
    title: string;
    intro: string;
    steps: { title: string; text: string }[];
    whyLabel: string;
    why: string;
  };
  experience: {
    label: string;
    title: string;
    /** compact: rendered as a short line (earlier roles). */
    items: { role: string; dates: string; text: string; compact?: boolean }[];
    educationLabel: string;
    education: string;
    certifications: string;
  };
  contact: {
    label: string;
    title: string;
    intro: string;
    directLabel: string;
    email: string;
    linkedin: Link;
    github: Link;
    cv: Link;
    form: {
      name: string;
      email: string;
      topic: string;
      topicPlaceholder: string;
      topics: { value: InquiryType; label: string }[];
      message: string;
      /** Label for the hidden honeypot field (screen readers are told to skip it). */
      honeypot: string;
      submit: string;
      sending: string;
      success: string;
      error: string;
      errors: { name: string; email: string; topic: string; message: string; rateLimit: string };
    };
  };
  notFound: { title: string; text: string; home: Link };
  footer: {
    /** "{year}" is replaced with the current year. */
    copyright: string;
    builtWith: string;
  };
};
