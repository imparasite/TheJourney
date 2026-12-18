import { contact, links } from "@/data/content";
import { asset } from "@/lib/asset";
import { Reveal, RevealGroup, RevealItem } from "./Reveal";

export function Contact() {
  const socials = [
    { label: "GitHub", href: links.github, icon: <GitHubIcon /> },
    { label: "LinkedIn", href: links.linkedin, icon: <LinkedInIcon /> },
  ];

  return (
    <section id="contact" data-nav="contact" aria-labelledby="contact-title" className="relative py-24 md:py-32">
      <div className="shell text-center">
        <div className="mx-auto max-w-3xl">
        <Reveal>
          <p className="eyebrow">{contact.eyebrow}</p>
          <h2 id="contact-title" className="mt-2 font-serif text-4xl font-semibold tracking-tight text-ink md:text-6xl">
            {contact.title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">{contact.text}</p>
        </Reveal>

        <RevealGroup className="mt-10 flex flex-col items-center gap-8" delay={0.1}>
          <RevealItem className="flex flex-wrap justify-center gap-3">
            <a
              href={`mailto:${links.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-terracotta-deep px-7 py-3.5 font-semibold text-paper shadow-[var(--shadow-lift)] transition-transform duration-300 hover:-translate-y-0.5"
            >
              <MailIcon />
              {contact.emailLabel}
            </a>
            <a
              href={asset(links.resume)}
              download
              className="inline-flex items-center gap-2 rounded-full border border-ink/70 px-7 py-3.5 font-semibold text-ink transition-colors hover:bg-ink hover:text-paper"
            >
              <DownloadIcon />
              {contact.resumeLabel}
            </a>
          </RevealItem>

          <RevealItem>
            <ul className="flex items-center gap-3" aria-label="Social links">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-[#fffaf0] text-ink ring-1 ring-ink/15 transition-colors hover:bg-ink hover:text-paper"
                  >
                    {s.icon}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${links.email}`}
                  aria-label="Email"
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-[#fffaf0] text-ink ring-1 ring-ink/15 transition-colors hover:bg-ink hover:text-paper"
                >
                  <MailIcon />
                </a>
              </li>
            </ul>
          </RevealItem>
        </RevealGroup>
        </div>
      </div>
    </section>
  );
}

function GitHubIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.83v1.54h.06c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.67 4.8 6.13V21h-4v-4.97c0-1.19-.02-2.71-1.65-2.71-1.65 0-1.9 1.29-1.9 2.62V21h-4V9.75Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 4v11m0 0 4.5-4.5M12 15l-4.5-4.5M5 20h14" />
    </svg>
  );
}
