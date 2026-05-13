import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { TechStack } from "@/components/sections/TechStack";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Maximilian Dell-Thibodeau | Full Stack Developer — New York",
  description:
    "Full Stack Developer specializing in Java, Spring Boot, microservices, and cloud-native systems. Based in New York.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <TechStack />
      <Projects />
      <Experience />
      <BlogPreview />
      <Contact />
    </>
  );
}
