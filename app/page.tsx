import dynamic from "next/dynamic";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";

const About = dynamic(() =>
  import("@/components/sections/About").then((m) => ({ default: m.About }))
);
const Services = dynamic(() =>
  import("@/components/sections/Services").then((m) => ({
    default: m.Services,
  }))
);
const Projects = dynamic(() =>
  import("@/components/sections/Projects").then((m) => ({
    default: m.Projects,
  }))
);
const Skills = dynamic(() =>
  import("@/components/sections/Skills").then((m) => ({ default: m.Skills }))
);
const Process = dynamic(() =>
  import("@/components/sections/Process").then((m) => ({ default: m.Process }))
);
const Testimonials = dynamic(() =>
  import("@/components/sections/Testimonials").then((m) => ({
    default: m.Testimonials,
  }))
);
const Contact = dynamic(() =>
  import("@/components/sections/Contact").then((m) => ({ default: m.Contact }))
);

function SectionRule() {
  return (
    <div className="mx-[5%] h-px bg-gradient-to-r from-transparent via-cyan-border to-transparent" />
  );
}

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SectionRule />
        <About />
        <SectionRule />
        <Services />
        <SectionRule />
        <Projects />
        <SectionRule />
        <Skills />
        <SectionRule />
        <Process />
        <SectionRule />
        <Testimonials />
        <SectionRule />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
