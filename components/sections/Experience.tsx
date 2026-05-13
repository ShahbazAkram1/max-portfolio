"use client";

import { motion, useReducedMotion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  client?: string;
  dateRange: string;
  isCurrent?: boolean;
  bullets: string[];
}

const EXPERIENCE: ExperienceEntry[] = [
  {
    id: "bender-highmark",
    role: "Software Developer (Contract)",
    company: "Bender Consulting Services",
    client: "Highmark Health / enGen",
    dateRange: "Jul 2025 – Dec 2025",
    isCurrent: true,
    bullets: [
      "Stabilized production batch pipelines for insurance billing by redesigning execution strategy and eliminating race conditions.",
      "Led root cause analysis on a member data mismatch affecting 2,000+ enrollment records using Oracle SQL tracing.",
      "Applied OWASP and CSP security remediations across backend workflows in a HIPAA-compliant environment.",
    ],
  },
  {
    id: "centers-plan",
    role: "Application Developer (Contract)",
    company: "Centers Plan for Healthy Living",
    dateRange: "Jul 2024 – Sep 2024",
    bullets: [
      "Wrote Python and SQL validation scripts for ETL pipeline correctness across Medicare and Medicaid enrollment datasets.",
      "Built reconciliation workflows comparing Salesforce and SQL Server records to catch enrollment mismatches before downstream submission.",
      "Automated recurring data validation reducing manual review time in a HIPAA-regulated environment.",
    ],
  },
  {
    id: "accent-berkshire",
    role: "Full Stack Engineer (Contract)",
    company: "Accent IT Software",
    client: "Berkshire Hathaway HomeServices",
    dateRange: "Oct 2023 – Jun 2024",
    bullets: [
      "Built and maintained REST APIs for quoting, authentication, and policy workflows using Spring Boot connected to React dashboards.",
      "Optimized PostgreSQL queries through indexing reducing API latency by ~30%; added Redis caching to cut repeated database round trips.",
      "Wrote Jest unit tests and Cypress end-to-end tests with post-deployment smoke checks.",
    ],
  },
  {
    id: "tcs-dtcc",
    role: "Software Engineer (Full Time)",
    company: "Tata Consultancy Services",
    client: "DTCC",
    dateRange: "Mar 2021 – Sep 2023",
    bullets: [
      "Developed and maintained Java/Spring Boot microservices on DTCC's Global Trade Repository, a regulated financial clearing platform.",
      "Traced Kafka and SQS/SNS message flows to identify failures across service boundaries; produced documented P1 triage paths.",
      "Drove backend test coverage from 60% to 80%+ using JUnit/Mockito with Jenkins, Maven, and SonarQube CI/CD gates.",
    ],
  },
];

function TimelineEntry({
  entry,
  index,
}: {
  entry: ExperienceEntry;
  index: number;
}) {
  const shouldReduce = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduce ? {} : { opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      className="relative pl-10"
    >
      {/* Timeline dot */}
      <div className="absolute left-0 top-1.5 flex items-center justify-center w-6 h-6 rounded-full bg-blue-500/20 border border-blue-500/40 z-10">
        <div className="w-2.5 h-2.5 rounded-full bg-blue-400" aria-hidden />
      </div>

      <div className="rounded-xl border border-(--border) bg-(--bg-card) p-6 hover:border-blue-500/30 transition-colors duration-300">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
          <div>
            <h3 className="text-base font-bold text-(--text-primary)">
              {entry.role}
            </h3>
            <div className="flex flex-wrap items-center gap-1.5 mt-1">
              <Briefcase className="h-3.5 w-3.5 text-blue-400 shrink-0" aria-hidden />
              <span className="text-sm font-medium text-blue-400">
                {entry.company}
              </span>
              {entry.client && (
                <>
                  <span className="text-(--text-muted) text-sm">→</span>
                  <span className="text-sm text-(--text-secondary) font-medium">
                    {entry.client}
                  </span>
                </>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-(--text-muted) font-mono whitespace-nowrap">
              {entry.dateRange}
            </span>
            {entry.isCurrent && (
              <Badge variant="success" className="text-xs">
                Current
              </Badge>
            )}
          </div>
        </div>

        {/* Bullets */}
        <ul className="space-y-2.5" aria-label="Responsibilities">
          {entry.bullets.map((bullet, i) => (
            <li
              key={i}
              className="flex items-start gap-3 text-sm text-(--text-secondary) leading-relaxed"
            >
              <span
                className="mt-2 h-1 w-1 rounded-full bg-blue-400 shrink-0"
                aria-hidden
              />
              {bullet}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduce = useReducedMotion();
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="experience"
      ref={ref}
      className="py-24 px-4 sm:px-6 lg:px-8"
      aria-labelledby="experience-heading"
    >
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={shouldReduce ? {} : { opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-blue-400 text-sm font-mono font-medium tracking-widest uppercase mb-3">
            Career
          </p>
          <h2
            id="experience-heading"
            className="text-3xl sm:text-4xl font-bold text-(--text-primary)"
          >
            Work Experience
          </h2>
        </motion.div>

        <div className="relative timeline-line space-y-8">
          {EXPERIENCE.map((entry, i) => (
            <TimelineEntry key={entry.id} entry={entry} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
