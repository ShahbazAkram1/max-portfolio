"use client";

import { motion, useReducedMotion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectCard, type ProjectData } from "@/components/shared/ProjectCard";
import { Button } from "@/components/ui/button";

export const FEATURED_PROJECTS: ProjectData[] = [
  {
    id: "call-center-ai",
    title: "Call Center Summarization AI",
    description:
      "Designed an event-driven AWS pipeline using S3, Lambda, AWS Transcribe, OpenAI API, and MongoDB to ingest audio/video files and produce structured call summaries asynchronously. Integrated LangChain for LLM orchestration with prompt engineering.",
    tags: ["AWS Lambda", "OpenAI API", "LangChain", "MongoDB", "Python", "S3"],
    githubUrl: "https://github.com/maxdellthibodeau",
  },
  {
    id: "global-trade-repo",
    title: "Global Trade Repository — DTCC",
    description:
      "Developed Java/Spring Boot microservices on a regulated financial clearing and settlement platform. Built REST APIs, traced Kafka/SQS message flows, and ran SQL reconciliation across PostgreSQL and Snowflake for regulatory audit workflows.",
    tags: ["Java", "Spring Boot", "Kafka", "PostgreSQL", "Snowflake", "AWS"],
    githubUrl: "https://github.com/maxdellthibodeau",
  },
  {
    id: "insurance-quoting-api",
    title: "Insurance Policy & Quoting API",
    description:
      "Built REST APIs for quoting, authentication, and policy workflows using Spring Boot connected to React dashboards. Optimized PostgreSQL queries reducing latency by 30% and added Redis caching for high-traffic endpoints.",
    tags: ["Spring Boot", "PostgreSQL", "Redis", "React", "Docker"],
    githubUrl: "https://github.com/maxdellthibodeau",
  },
];

export function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduce = useReducedMotion();
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="projects"
      ref={ref}
      className="py-24 px-4 sm:px-6 lg:px-8 bg-(--bg-card)"
      aria-labelledby="projects-heading"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={shouldReduce ? {} : { opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-blue-400 text-sm font-mono font-medium tracking-widest uppercase mb-3">
            Portfolio
          </p>
          <h2
            id="projects-heading"
            className="text-3xl sm:text-4xl font-bold text-(--text-primary)"
          >
            Featured Projects
          </h2>
        </motion.div>

        {/* grid with items-stretch ensures equal-height cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch mb-12">
          {FEATURED_PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        <motion.div
          initial={shouldReduce ? {} : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <Button asChild variant="outline" size="lg">
            <Link href="/projects">
              View All Projects
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
