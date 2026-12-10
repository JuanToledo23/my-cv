import type { SiteContent } from "./types";

export const en: SiteContent = {
  locale: "en",
  meta: {
    title: "Juan Toledo — Senior Software Engineer · End-to-end products",
    description:
      "I deliver complete products from definition to production with a spec-driven, AI-assisted methodology.",
    path: "/",
    ogLocale: "en_US",
    ogTagline: "Senior Software Engineer · End-to-end products",
    ogAlt: "Juan Toledo, Senior Software Engineer. End-to-end products.",
    jobTitle: "Senior Software Engineer",
    locality: "Mexico City",
  },
  nav: {
    home: "Juan Toledo",
    skipToContent: "Skip to content",
    menu: "Menu",
    newTab: "opens in a new tab",
    links: [
      { label: "Recognition", href: "#recognition" },
      { label: "Work", href: "#work" },
      { label: "How I work", href: "#method" },
      { label: "Experience", href: "#experience" },
      { label: "Contact", href: "#contact" },
    ],
    switch: { label: "ES", href: "/es", lang: "es", srText: "Ver en español" },
  },
  hero: {
    kicker: "Juan Alberto Toledo Tello · Mexico City",
    h1: "I take products from an idea to production.",
    lead: "Senior software engineer with 9+ years. I build with AI coding agents under a clear method: specify first, build in small verified steps, and review everything before it ships.",
    primary: { label: "See the work", href: "#work" },
    secondary: { label: "Download CV (Spanish)", href: "/cv/Juan-Toledo-CV-ES.pdf" },
    factsLabel: "Selected results",
    facts: [
      "NASA Space Apps 2026 · Global Nominee",
      "Frontier Hackathon · Finalist, 2nd of 14",
      "9+ years shipping software to production",
    ],
  },
  recognition: {
    label: "Recognition",
    title: "Recent work, put to the test",
    stories: [
      {
        slug: "zafra-radar",
        tag: "NASA Space Apps Challenge 2026 · Global Nominee · Local distinction “Impacto Morelos”",
        title: "Zafra Radar",
        statement:
          "It shows, field by field, where the sugarcane has already been cut, using radar images taken from space.",
        body: "I am from Zacatepec, Morelos, a sugar-mill town. Radar satellites can see the ground through clouds and smoke, by day or by night, so Zafra Radar reads data from NASA's NISAR radar satellite and marks each field as standing or harvested. It confirms burns with NASA fire data and writes a short, plain-language summary of each field with a language model.",
        facts: [
          "Validated in Morelos, Mexico, and in Ribeirão Preto, Brazil, and compared against official harvest figures.",
          "The research library was published as open source (MIT) before the event; the application was built during the hackathon weekend.",
          "One of the projects the Zacatepec site sent on to NASA's global judging.",
        ],
        links: [
          { label: "Open the app", href: "https://zafraradar.earth" },
          { label: "Project page", href: "https://hola.zafraradar.earth" },
          { label: "App code", href: "https://github.com/JuanToledo23/zafra-radar-app" },
          { label: "Research code", href: "https://github.com/JuanToledo23/zafra-radar-research" },
        ],
        image: {
          src: "/work/zafra-radar-app.png",
          alt: "Zafra Radar map showing sugarcane fields around Zacatepec, Morelos",
          width: 2880,
          height: 1800,
        },
      },
      {
        slug: "kipu-anonymizer",
        tag: "Frontier Hackathon (Lab10) · Mexico City, 2026 · Finalist",
        title: "Kipu Anonymizer",
        statement: "A tool that removes personal information from data, so it can be shared without exposing anyone.",
        body: "Built in a single day at an in-person hackathon. The challenge was to let a company share its data while protecting the people in it. Each team's tool was scored against a dataset the teams never saw.",
        facts: [
          "96.9 out of 100 on the hidden dataset.",
          "2nd of 14 teams in its challenge; finalist.",
          "42 in-person participants, out of 190 applicants.",
          "Open source (MIT).",
        ],
        links: [
          { label: "Code", href: "https://github.com/JuanToledo23/kipu-anonymizer" },
          { label: "System design", href: "https://juantoledo23.github.io/kipu-anonymizer" },
        ],
        image: {
          src: "/work/kipu-design.png",
          alt: "System design page of Kipu Anonymizer",
          width: 2880,
          height: 1800,
        },
      },
    ],
  },
  work: {
    label: "Work",
    title: "In production",
    detailsLabel: "Details",
    blockLabels: {
      problem: "Problem",
      built: "What I built",
      time: "Time",
      result: "Result",
      stack: "Stack",
    },
    cases: [
      {
        slug: "navigator",
        title: "Navigator, account search for Customer Success teams",
        meta: "QuadSci · 2026 · In production · Team project",
        statement:
          "A search tool that helps customer-success teams find which client accounts are growing and which are at risk.",
        details: {
          problem:
            "Customer Success managers at B2B software companies need to find which customers are growing, which are at risk and why, across hundreds of accounts and many months of data.",
          built:
            "A search engine where a CSM combines business criteria (growth, feature usage, risk signals), saves searches, compares results across months (which accounts stayed, entered or exited) and exports them. I own the project end to end: architecture, task definition, backend, and integrating the team's frontend work.",
          time: "Delivered in iterations with team code review and weekly live demos to the CEO and product.",
          result: "Core search, month comparison and export working; in production.",
        },
        stack: "FastAPI · Vue 3 · PostgreSQL · Docker (AWS, GCP, Azure)",
      },
      {
        slug: "traxion",
        meta: "Traxión · 2024 – 2026 · Mexico City",
        figure: { from: 30, to: 8, unit: "min" },
        statement:
          "I redesigned the bulk-update engine of an employee-transport platform: more than 50,000 records across 5 databases, from 30 minutes down to 8, with zero failures.",
        facts: [
          "6 of 27 microservices built from scratch.",
          "A 24/7 WhatsApp assistant that issues access passes.",
          "A real-time monitor for hundreds of vehicles.",
        ],
        stack: "React · TypeScript · Node.js · Python · AWS",
      },
    ],
  },
  projects: {
    label: "Projects",
    title: "Own projects and open source",
    items: [
      {
        slug: "wapi",
        title: "Wapi, WhatsApp + Instagram inbox with an AI agent",
        year: "2025",
        summary:
          "One inbox for WhatsApp and Instagram, with an AI agent that answers customers and hands off to a person when needed.",
        stack: "Chatwoot · Hono.js · OpenAI · WhatsApp Business API",
        links: [{ label: "github.com/JuanToledo23/wapi-agent", href: "https://github.com/JuanToledo23/wapi-agent" }],
        details: {
          problem:
            "Small businesses in Mexico sell and support customers over WhatsApp and Instagram, from several phones, with no history and nobody answering at night.",
          built:
            "A single inbox for both channels with an AI agent that answers on its own and hands off to a person when needed. Two demo agents (a notary and a recruiter) and a live demo with a real client.",
          time: "Full demo stack built from scratch; this is where I consolidated the spec-driven method I use today.",
          result: "Working demo with a registered WhatsApp Business account.",
        },
      },
      {
        slug: "brightpath",
        title: "BrightPath, EdTech SaaS for private schools",
        year: "2025 – present",
        summary: "A platform for private schools to create assessments and check them against the official curriculum.",
        stack: "Next.js · Supabase (RLS) · pgvector · Claude API",
        details: {
          problem:
            "Private schools write assessments by hand and have no fast way to check that questions actually match the official curriculum.",
          built:
            "A platform where schools create and validate assessments. 965-question bank, 670+ questions auto-classified by competency with the Claude API, and validation against 68 official documents through semantic search (RAG on pgvector). Google and Microsoft sign-in, data isolated per school.",
          time: "Built alongside my main job.",
          result: "Working product with a pedagogical-expert portal.",
        },
      },
      {
        slug: "analytics-dashboard",
        title: "Analytics dashboard with AI",
        year: "2026",
        summary:
          "A demo analytics dashboard with an AI chat over the data, recommendations written by a language model, and 424 automated tests.",
        stack: "Vue 3 · FastAPI · Docker · CI/CD",
        links: [
          { label: "github.com/JuanToledo23/spacex-dashboard", href: "https://github.com/JuanToledo23/spacex-dashboard" },
        ],
      },
      {
        slug: "sobremesa",
        title: "Sobremesa, ordering and pay-at-table for restaurants",
        year: "2026",
        summary: "Diners scan a QR code, order and pay from their phone.",
        stack: "React (PWA) · FastAPI · PostgreSQL · Conekta",
        links: [{ label: "github.com/JuanToledo23/sobremesa", href: "https://github.com/JuanToledo23/sobremesa" }],
        details: {
          problem:
            "Diners in Mexico still wait for the waiter to order and to pay, and splitting the bill is a mess. Restaurants lose table turns and tips.",
          built:
            "Diners scan a QR, order and pay from their phone. Each person can run their own tab, or the table can order through the waiter as usual, and both coexist. Staff console, owner dashboard and menu management included.",
          time: "Defined and built in 2 weeks at 2 hours a day, in 10 verified sub-specs.",
          result: "Complete product ready for pilot; now in usability tests with real diners.",
        },
      },
      {
        slug: "motion-catalog",
        title: "Motion Catalog",
        year: "2026",
        summary: "A catalog of advanced web animations built with code.",
        stack: "Astro · GSAP · Lenis",
        links: [{ label: "motion.cauce.tech", href: "https://motion.cauce.tech" }],
        thumb: { src: "/work/motion-catalog.png", width: 2880, height: 1800 },
      },
    ],
    others:
      "Also: Tendero, a turnkey POS kit for micro-businesses on Android tablets (2025, paused) · Cauce, a digital product consultancy, cauce.tech (2024 – present).",
  },
  method: {
    label: "Method",
    title: "How I work",
    intro:
      "Spec-driven development with AI coding agents as supervised implementers. The agent writes; I decide and verify.",
    steps: [
      {
        title: "Investigate first",
        text: "Before proposing anything I read the existing code and the real constraints. No assumptions; the report comes before the design.",
      },
      {
        title: "Write a closed specification",
        text: "Each feature becomes a spec with scope, data model, API contract and acceptance criteria. If it isn't in the spec, it isn't built.",
      },
      {
        title: "Build in verifiable blocks",
        text: "I implement with Claude Code in small sub-specs, each one tested and reviewed before the next. The agent writes; I decide and verify.",
      },
      {
        title: "Verify and ship",
        text: "Tests, a hard code review and a real-environment check before every delivery. Then the next block.",
      },
    ],
    whyLabel: "Why it matters",
    why: "The result is predictable: you know what you're getting, when, and it keeps working after I'm done. That's the difference between fast and merely quick.",
  },
  experience: {
    label: "Experience",
    title: "Where I've built",
    items: [
      {
        role: "Senior Full-Stack Developer — QuadSci (United States, remote)",
        dates: "Mar 2026 – Present",
        text: "B2B customer analytics platform. Navigator (above), performance work, ML model integration, corporate sign-in (Entra ID, Okta), production incident diagnosis. FastAPI, Vue 3, PostgreSQL, Docker on AWS/GCP/Azure.",
      },
      {
        role: "Full-Stack Developer & Solutions Architect — Traxión (Mexico City)",
        dates: "Apr 2024 – Mar 2026",
        text: "Employee transportation platform. Built 6 of 27 microservices from scratch: bulk-update engine (50,000+ records, 30 → 8 min), 24/7 WhatsApp assistant on AWS ECS, real-time vehicle monitor, QR service generating 10,000+ codes per request. React, TypeScript, Node.js, Python, AWS.",
      },
      {
        role: "Earlier",
        compact: true,
        dates: "2017 – 2023",
        text: "Frontend Developer at PALO IT (2022–2023) and moons (2021–2022); Frontend/UX Developer at Grupo Salinas (2019–2021); Front End Developer at INEEL (2017–2019).",
      },
    ],
    educationLabel: "Education",
    education:
      "M.Sc. Management & Web Engineering, UNIR (2024) · B.Eng. Computer Systems Engineering, TecNM Zacatepec (2017)",
    certifications:
      "Certifications: Claude Code in Action (Anthropic) · Scrum Foundation Professional Certificate (CertiProf) · JavaScript Developer",
  },
  contact: {
    label: "Contact",
    title: "Let's talk",
    intro: "Tell me what you're building. I reply within a day.",
    directLabel: "Direct",
    email: "johntoledot@gmail.com",
    linkedin: {
      label: "linkedin.com/in/juan-alberto-toledo-tello",
      href: "https://www.linkedin.com/in/juan-alberto-toledo-tello",
    },
    github: { label: "github.com/JuanToledo23", href: "https://github.com/JuanToledo23" },
    cv: { label: "Download CV (PDF, Spanish)", href: "/cv/Juan-Toledo-CV-ES.pdf" },
    form: {
      name: "Name",
      email: "Email",
      topic: "What is this about?",
      topicPlaceholder: "Choose one",
      topics: [
        { value: "senior", label: "A senior role" },
        { value: "product", label: "Building a product" },
        { value: "other", label: "Something else" },
      ],
      message: "Message",
      honeypot: "Leave this field empty",
      submit: "Send",
      sending: "Sending…",
      success: "Thanks, I'll get back to you soon.",
      error: "Something went wrong. Email me directly at johntoledot@gmail.com.",
      errors: {
        name: "Please enter your name (up to 80 characters).",
        email: "Please enter a valid email address.",
        topic: "Please choose what this is about.",
        message: "Please write a message between 20 and 2000 characters.",
        rateLimit: "Too many messages in a short time. Please try again later or email me directly.",
      },
    },
  },
  notFound: {
    title: "Page not found",
    text: "This page doesn't exist. The whole site is on one page.",
    home: { label: "Go to the home page", href: "/" },
  },
  footer: {
    copyright: "© {year} Juan Alberto Toledo Tello",
    builtWith: "Built with Next.js",
  },
};
