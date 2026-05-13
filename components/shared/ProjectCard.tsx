"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export interface ProjectData {
  id: string;
  title: string;
  description: string;
  tags: string[];
  githubUrl?: string;
  detailsUrl?: string;
}

interface ProjectCardProps {
  readonly project: ProjectData;
  readonly index?: number;
}

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const shouldReduce = useReducedMotion();

  return (
    <motion.article
      initial={shouldReduce ? {} : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative flex flex-col h-full rounded-xl border border-(--border) bg-(--bg-card) overflow-hidden hover:border-blue-500/50 transition-all duration-300"
      style={{ boxShadow: "0 0 0 0 rgba(59,130,246,0)" }}
      whileHover={shouldReduce ? {} : { boxShadow: "0 0 30px rgba(59,130,246,0.12)" }}
      aria-label={project.title}
    >
      {/* Top accent glow bar */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-blue-500/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden />

      {/* Card body — flex-col + flex-1 ensures equal height */}
      <div className="flex flex-col flex-1 p-6">
        {/* Title */}
        <h3 className="text-base font-bold text-(--text-primary) mb-3 group-hover:text-blue-400 transition-colors leading-snug">
          {project.title}
        </h3>

        {/* Description — flex-1 pushes footer to bottom */}
        <p className="flex-1 text-sm text-(--text-secondary) leading-relaxed mb-5">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-6" aria-label="Technologies used">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="default" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>

        {/* Actions — always at bottom */}
        <div className="flex items-center gap-3 pt-4 border-t border-(--border)">
          {project.detailsUrl ? (
            <a
              href={project.detailsUrl}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-(--text-secondary) hover:text-blue-400 border border-(--border) hover:border-blue-500/40 rounded-lg px-3 py-1.5 transition-all duration-200"
            >
              <ArrowUpRight className="h-3 w-3" aria-hidden />
              View Details
            </a>
          ) : null}

          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} on GitHub`}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-(--text-secondary) hover:text-blue-400 border border-(--border) hover:border-blue-500/40 rounded-lg px-3 py-1.5 transition-all duration-200"
            >
              {/* GitHub SVG — lucide Github icon is deprecated */}
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden>
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              GitHub
            </a>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}
