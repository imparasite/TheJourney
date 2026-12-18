import { exploring } from "@/data/content";
import { RevealGroup, RevealItem } from "./Reveal";

/** A small strip: what I'm learning right now. */
export function Exploring() {
  return (
    <section aria-labelledby="exploring-title" className="relative shell">
      <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-8 text-paper md:px-12 md:py-10">
        <div className="paper-grain pointer-events-none absolute inset-0 opacity-20 mix-blend-screen" aria-hidden="true" />
        <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:gap-10">
          <h2 id="exploring-title" className="flex-none font-hand text-3xl leading-none text-ochre md:text-4xl">
            {exploring.title}
            <span aria-hidden="true"> →</span>
          </h2>
          <RevealGroup as="ul" className="flex flex-1 flex-wrap gap-3" stagger={0.1}>
            {exploring.items.map((item) => (
              <RevealItem
                as="li"
                key={item.name}
                className="flex items-baseline gap-2 rounded-full border border-paper/25 px-4 py-2"
              >
                <span className="font-semibold">{item.name}</span>
                <span className="text-sm text-paper/70">{item.detail}</span>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
