import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Education } from "@/components/sections/education";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Services } from "@/components/sections/services";
import { Skills } from "@/components/sections/skills";
import { TechMarquee } from "@/components/sections/tech-marquee";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ScrollPill } from "@/components/scroll-pill";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TechMarquee />
        <About />
        <Skills />
        <Education />
        <Services />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <ScrollPill />
    </>
  );
}
