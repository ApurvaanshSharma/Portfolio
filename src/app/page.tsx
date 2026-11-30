import { Header } from "@/components/Header";
import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/about/About";
import { Work } from "@/components/work/Work";
import { Experience } from "@/components/experience/Experience";
import { Section } from "@/components/ui/Section";
import { SkillIndex } from "@/components/skills/SkillIndex";
import { Contact } from "@/components/contact/Contact";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/ui/BackToTop";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Work />
        <Experience />
        <Section
          id="skills"
          title="An index of tools."
          deck="Everything on the résumé, with a pointer to where each one was actually used. No progress bars."
        >
          <SkillIndex />
        </Section>
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
