"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { Clock, Calendar } from "lucide-react";
import { formatDate } from "@/lib/utils";

export interface BlogPostData {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  readTime: string;
}

interface BlogCardProps {
  readonly post: BlogPostData;
  readonly index?: number;
}

const CATEGORY_STYLES: Record<string, { banner: string; badge: string }> = {
  Backend:      { banner: "from-blue-600/30 to-blue-900/20", badge: "bg-blue-500/15 text-blue-400 border-blue-500/30" },
  Architecture: { banner: "from-violet-600/30 to-violet-900/20", badge: "bg-violet-500/15 text-violet-400 border-violet-500/30" },
  Security:     { banner: "from-emerald-600/30 to-emerald-900/20", badge: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30" },
};

const DEFAULT_STYLE = { banner: "from-slate-600/20 to-slate-900/10", badge: "bg-slate-500/15 text-slate-400 border-slate-500/30" };

export function BlogCard({ post, index = 0 }: BlogCardProps) {
  const shouldReduce = useReducedMotion();
  const primaryTag = post.tags[0] ?? "";
  const style = CATEGORY_STYLES[primaryTag] ?? DEFAULT_STYLE;

  return (
    <motion.article
      initial={shouldReduce ? {} : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative flex flex-col h-full"
    >
      <Link
        href={`/blog/${post.slug}`}
        className="flex flex-col h-full rounded-xl border border-(--border) bg-(--bg-card) overflow-hidden hover:border-blue-500/40 transition-all duration-300"
        aria-label={`Read: ${post.title}`}
        style={{ textDecoration: "none" }}
      >
        {/* Colored category banner */}
        <div className={`h-1.5 w-full bg-linear-to-r ${style.banner}`} aria-hidden />

        <div className="flex flex-col flex-1 p-6">
          {/* Top row: category badge + read time pill */}
          <div className="flex items-center justify-between gap-2 mb-4">
            <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${style.badge}`}>
              {primaryTag}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/5 border border-white/10 px-2.5 py-0.5 text-xs font-medium text-(--text-muted)">
              <Clock className="h-3 w-3" aria-hidden />
              {post.readTime}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-base font-bold text-(--text-primary) mb-2 group-hover:text-blue-400 transition-colors leading-snug flex-none">
            {post.title}
          </h3>

          {/* Excerpt */}
          <p className="flex-1 text-sm text-(--text-secondary) leading-relaxed mb-5 line-clamp-3">
            {post.description}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-(--border) mt-auto">
            <span className="flex items-center gap-1.5 text-xs text-(--text-muted)">
              <Calendar className="h-3 w-3" aria-hidden />
              {formatDate(post.date)}
            </span>
            <span className="text-xs text-blue-400 font-medium group-hover:underline underline-offset-2">
              Read →
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
