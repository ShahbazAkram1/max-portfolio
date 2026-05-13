"use client";

import { motion, useReducedMotion, useInView } from "framer-motion";
import { useRef } from "react";

interface Tech {
  name: string;
  icon: string;
  color: string;
}

const TECH_STACK: Tech[] = [
  { name: "Java", icon: "☕", color: "#f89820" },
  { name: "Spring Boot", icon: "🍃", color: "#6db33f" },
  { name: "Node.js", icon: "🟩", color: "#339933" },
  { name: "TypeScript", icon: "🔷", color: "#3178c6" },
  { name: "Python", icon: "🐍", color: "#3776ab" },
  { name: "React", icon: "⚛️", color: "#61dafb" },
  { name: "Angular", icon: "🔺", color: "#dd0031" },
  { name: "PostgreSQL", icon: "🐘", color: "#336791" },
  { name: "Oracle SQL", icon: "🗃️", color: "#f80000" },
  { name: "Snowflake", icon: "❄️", color: "#29b5e8" },
  { name: "Kafka", icon: "📨", color: "#231f20" },
  { name: "Redis", icon: "⚡", color: "#dc382d" },
  { name: "Docker", icon: "🐳", color: "#2496ed" },
  { name: "AWS", icon: "☁️", color: "#ff9900" },
  { name: "AWS Lambda", icon: "λ", color: "#ff9900" },
  { name: "OpenAI API", icon: "🤖", color: "#10a37f" },
  { name: "JWT / OAuth2", icon: "🔐", color: "#10b981" },
  { name: "Git", icon: "🔀", color: "#f05032" },
];

function TechCard({ tech, index }: { tech: Tech; index: number }) {
  const shouldReduce = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduce ? {} : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={shouldReduce ? {} : { scale: 1.05, y: -4 }}
      className="group flex flex-col items-center gap-3 p-4 rounded-xl border border-(--border) bg-(--bg-card) hover:border-blue-500/40 hover:bg-(--bg-card-hover) glow-blue-hover transition-all duration-300 cursor-default"
    >
      <span
        className="text-3xl transition-transform duration-300 group-hover:scale-110"
        role="img"
        aria-label={tech.name}
      >
        {tech.icon}
      </span>
      <span className="text-xs sm:text-sm font-medium text-(--text-secondary) group-hover:text-(--text-primary) transition-colors text-center">
        {tech.name}
      </span>
    </motion.div>
  );
}

export function TechStack() {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduce = useReducedMotion();
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="tech-stack"
      ref={ref}
      className="py-24 px-4 sm:px-6 lg:px-8"
      aria-labelledby="tech-heading"
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={shouldReduce ? {} : { opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-blue-400 text-sm font-mono font-medium tracking-widest uppercase mb-3">
            Skills
          </p>
          <h2
            id="tech-heading"
            className="text-3xl sm:text-4xl font-bold text-(--text-primary)"
          >
            Technologies I Work With
          </h2>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-3">
          {TECH_STACK.map((tech, i) => (
            <TechCard key={tech.name} tech={tech} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
