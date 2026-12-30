import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Security } from "@/components/sections/security";
import { Skills } from "@/components/sections/skills";
import { Projects } from "@/components/sections/projects";
import { Experience } from "@/components/sections/experience";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Security />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
    </>
  );
}
