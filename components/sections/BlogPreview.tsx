"use client";

import { motion, useReducedMotion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlogCard, type BlogPostData } from "@/components/shared/BlogCard";
import { Button } from "@/components/ui/button";

export const PREVIEW_POSTS: BlogPostData[] = [
  {
    slug: "idempotent-rest-apis",
    title: "Designing Idempotent REST APIs in Spring Boot",
    description:
      "Idempotency is a critical property for building reliable APIs. Learn how to implement idempotent endpoints in Spring Boot using idempotency keys and database-backed deduplication.",
    date: "2025-03-18",
    tags: ["Backend"],
    readTime: "8 min read",
  },
  {
    slug: "rabbitmq-vs-kafka",
    title: "RabbitMQ vs Kafka: Which Should You Choose?",
    description:
      "A practical comparison of RabbitMQ and Apache Kafka for Java developers. Covers throughput, delivery guarantees, use cases, and when to reach for each in a microservices architecture.",
    date: "2025-02-05",
    tags: ["Architecture"],
    readTime: "6 min read",
  },
  {
    slug: "jwt-vs-session-auth",
    title: "JWT vs Session Auth: A Practical Comparison",
    description:
      "Stateless JWTs or server-side sessions — which is right for your Spring Boot application? This post breaks down the security trade-offs, scalability implications, and implementation patterns.",
    date: "2025-01-14",
    tags: ["Security"],
    readTime: "5 min read",
  },
];

export function BlogPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduce = useReducedMotion();
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="blog"
      ref={ref}
      className="py-24 px-4 sm:px-6 lg:px-8"
      aria-labelledby="blog-heading"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={shouldReduce ? {} : { opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-blue-400 text-sm font-mono font-medium tracking-widest uppercase mb-3">
            Writing
          </p>
          <h2
            id="blog-heading"
            className="text-3xl sm:text-4xl font-bold text-(--text-primary)"
          >
            Latest Articles
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {PREVIEW_POSTS.map((post, i) => (
            <BlogCard key={post.slug} post={post} index={i} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={shouldReduce ? {} : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <Button asChild variant="outline" size="lg">
            <Link href="/blog">
              Read All Articles
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
