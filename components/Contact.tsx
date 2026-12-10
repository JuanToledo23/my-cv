import type { SiteContent } from "@/content/types";
import { ContactForm } from "./ContactForm";
import { Section } from "./Section";
import { grid12, label, textLink } from "./styles";

type Props = { contact: SiteContent["contact"]; newTab: string; number: number };

export function Contact({ contact, newTab, number }: Props) {
  const direct = [
    { label: contact.email, href: `mailto:${contact.email}`, external: false },
    { ...contact.linkedin, external: true },
    { ...contact.github, external: true },
  ];
  return (
    <Section id="contact" number={number} label={contact.label} title={contact.title} intro={contact.intro}>
      <div className={grid12}>
        <div className="lg:col-span-4 lg:col-start-1">
          <p className={label}>{contact.directLabel}</p>
          <ul className="mt-4 border-b border-rule">
            {direct.map((link) => (
              <li key={link.href} className="border-t border-rule py-3">
                <a
                  href={link.href}
                  {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={`${textLink} break-words text-meta font-medium`}
                >
                  {link.label}
                  {link.external && <span className="sr-only"> ({newTab})</span>}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-8">
            <a href={contact.cv.href} download className={`${textLink} text-meta font-medium`}>
              {contact.cv.label}
            </a>
          </p>
        </div>
        <div className="relative mt-14 lg:col-span-7 lg:col-start-6 lg:mt-0">
          <ContactForm form={contact.form} />
        </div>
      </div>
    </Section>
  );
}
