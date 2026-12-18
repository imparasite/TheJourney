import { journeyIntro } from "@/data/content";
import { Reveal } from "../Reveal";
import { JourneyMap } from "./JourneyMap";

export function Journey() {
  return (
    <section id="journey" data-nav="journey" aria-labelledby="journey-title" className="shell relative pb-10 pt-24 md:pt-32">
      <Reveal className="mx-auto mb-10 max-w-2xl px-2 text-center md:mb-16">
        <p className="eyebrow">{journeyIntro.eyebrow}</p>
        <h2 id="journey-title" className="mt-2 font-serif text-4xl font-semibold tracking-tight text-ink md:text-6xl">
          {journeyIntro.title}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-ink-soft md:text-lg">{journeyIntro.text}</p>
      </Reveal>
      <JourneyMap />
    </section>
  );
}
