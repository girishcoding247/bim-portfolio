import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Credentials } from "@/components/sections/Credentials";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";
import { Skills } from "@/components/sections/Skills";
import { Tutorials } from "@/components/sections/Tutorials";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Tutorials />
      <Skills />
      <Services />
      <Projects />
      <Experience />
      <section className="bg-paper-2 px-5 pb-28 sm:px-10">
        <div className="mx-auto max-w-[1400px]">
          <Credentials />
        </div>
      </section>
      <Contact />
    </>
  );
}
