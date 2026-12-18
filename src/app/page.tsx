import { Contact } from "@/components/Contact";
import { Exploring } from "@/components/Exploring";
import { Hero } from "@/components/Hero";
import { Journey } from "@/components/Journey/Journey";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { TheEnd } from "@/components/TheEnd";
import { Work } from "@/components/Work";

export default function Home() {
  // Evaluated at build time (static export).
  const year = new Date().getFullYear();

  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Journey />
        <Work />
        <Projects />
        <Skills />
        <Exploring />
        <Contact />
        <TheEnd year={year} />
      </main>
    </>
  );
}
