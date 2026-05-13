"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download, Circle } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Hero() {
  const shouldReduce = useReducedMotion();

  const fadeUp = {
    initial: shouldReduce ? {} : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
  };

  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
      aria-label="Introduction"
    >
      {/* Animated grid dot background */}
      <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" aria-hidden />

      {/* Radial gradient overlay — gives depth */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 90% 70% at 50% 40%, rgba(59,130,246,0.08) 0%, rgba(59,130,246,0.03) 40%, transparent 70%)",
        }}
      />

      {/* Floating orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full pointer-events-none"
        aria-hidden
        animate={shouldReduce ? {} : { scale: [1, 1.15, 1], opacity: [0.04, 0.08, 0.04] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        style={{ background: "radial-gradient(circle, rgba(59,130,246,0.4), transparent 70%)" }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-48 h-48 rounded-full pointer-events-none"
        aria-hidden
        animate={shouldReduce ? {} : { scale: [1, 1.2, 1], opacity: [0.03, 0.07, 0.03] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        style={{ background: "radial-gradient(circle, rgba(99,102,241,0.4), transparent 70%)" }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Open to opportunities badge */}
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-sm font-medium"
        >
          <Circle className="h-2 w-2 fill-emerald-400 text-emerald-400 animate-pulse" aria-hidden />
          Open to opportunities
        </motion.div>

        {/* Headline — smaller on mobile to avoid bad wraps */}
        <motion.h1
          {...fadeUp}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-3xl sm:text-5xl md:text-6xl lg:text-[4.5rem] font-bold tracking-tight text-(--text-primary) mb-5 leading-tight"
        >
          Hi, I&apos;m{" "}
          <span className="gradient-text whitespace-nowrap">
            Maximilian Dell-Thibodeau
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          {...fadeUp}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-xl sm:text-2xl text-(--text-secondary) font-medium mb-6"
        >
          Full Stack Developer —{" "}
          <span className="text-blue-400">New York</span>
        </motion.p>

        {/* Description */}
        <motion.p
          {...fadeUp}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-2xl mx-auto text-base sm:text-lg text-(--text-muted) leading-relaxed mb-10"
        >
          Backend-focused full stack developer with 4+ years of production
          experience building reliable APIs, data pipelines, and event-driven
          systems. Core strengths in Spring Boot, Node.js, AWS, and distributed
          systems.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button asChild size="lg">
            <Link href="/projects">
              View My Work
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Button>

          <a
            href="/resume/Max_DellThibodeau_FullStack_Developer_Resume.pdf"
            download="Max_DellThibodeau_FullStack_Developer_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 h-12 px-8 text-base rounded-lg border border-blue-500/50 text-blue-400 hover:border-blue-400 hover:text-white hover:bg-blue-500/10 bg-transparent transition-all duration-200 font-medium"
          >
            <Download className="h-4 w-4" aria-hidden />
            Download Resume
          </a>
        </motion.div>
      </div>
    </section>
  );
}
