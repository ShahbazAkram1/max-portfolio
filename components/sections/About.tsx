"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useInView } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";
import Image from "next/image";

const CREDENTIALS = [
  {
    icon: GraduationCap,
    label: "B.A. in Mathematics",
    sub: "CUNY Lehman College · 2020",
  },
  {
    icon: Award,
    label: "Applied Generative AI",
    sub: "Interview Kickstart · Apr 2025",
  },
];

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduce = useReducedMotion();
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="about"
      ref={ref}
      className="py-24 px-4 sm:px-6 lg:px-8"
      aria-labelledby="about-heading"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={shouldReduce ? {} : { opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-blue-400 text-sm font-mono font-medium tracking-widest uppercase mb-3">
            About
          </p>
          <h2
            id="about-heading"
            className="text-3xl sm:text-4xl font-bold text-(--text-primary)"
          >
            Who I Am
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          {/* Avatar */}
          <motion.div
            initial={shouldReduce ? {} : { opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2 flex justify-center lg:justify-start"
          >
            <div className="relative">
              <div className="w-52 h-52 sm:w-64 sm:h-64 rounded-2xl border-2 border-(--border) overflow-hidden">
                <Image
                  src="/Max_DellThibodeau.png"
                  alt="Maximilian Dell-Thibodeau"
                  width={256}
                  height={256}
                  className="w-full h-full object-cover object-top"
                  priority
                />
              </div>
              {/* Decorative corner accent */}
              <div
                className="absolute -bottom-3 -right-3 w-full h-full rounded-2xl border-2 border-blue-500/30 -z-10"
                aria-hidden
              />
            </div>
          </motion.div>

          {/* Bio + credentials */}
          <motion.div
            initial={shouldReduce ? {} : { opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3 flex flex-col gap-6"
          >
            <div className="space-y-4 text-(--text-secondary) leading-relaxed">
              <p>
                I&apos;m a Full Stack Developer based in New York with a strong
                foundation in backend engineering — particularly Java and Spring
                Boot microservices — and hands-on experience building
                cloud-native systems at scale. I&apos;ve contributed to
                high-throughput platforms at DTCC, Highmark Health, and
                Berkshire Hathaway HomeServices.
              </p>
              <p>
                My recent work spans AI-augmented backends (LangChain, OpenAI
                API, AWS Lambda), event-driven architectures with Kafka, and
                data pipelines integrating PostgreSQL, Snowflake, and Oracle
                SQL. On the frontend, I build clean React and Angular
                interfaces that make complex data accessible.
              </p>
              <p>
                Outside of work, I run{" "}
                <a
                  href="https://dtwebsolutions.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:underline underline-offset-2"
                >
                  DT Web Solutions
                </a>
                , a small consultancy delivering full stack web applications
                for clients. I&apos;m always open to interesting engineering
                challenges — feel free to reach out.
              </p>
            </div>

            {/* Credentials */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              {CREDENTIALS.map(({ icon: Icon, label, sub }) => (
                <div
                  key={label}
                  className="flex items-start gap-3 rounded-xl border border-(--border) bg-(--bg-card) px-4 py-3 flex-1"
                >
                  <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 shrink-0 mt-0.5">
                    <Icon className="h-4 w-4 text-blue-400" aria-hidden />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-(--text-primary) leading-snug">
                      {label}
                    </p>
                    <p className="text-xs text-(--text-muted) mt-0.5">{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
