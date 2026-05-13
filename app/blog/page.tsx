import type { Metadata } from "next";
import { BlogCard } from "@/components/shared/BlogCard";
import { PenLine } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Articles on Java backend engineering, Spring Boot, microservices, distributed systems, and cloud-native architecture by Max Dell Thibodeau.",
  openGraph: {
    title: "Blog | Max Dell Thibodeau",
    description:
      "Articles on Java, Spring Boot, microservices, and distributed systems.",
  },
};

const ALL_POSTS = [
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

export default function BlogPage() {
  return (
    <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-14 text-center">
          <p className="text-blue-400 text-sm font-mono font-medium tracking-widest uppercase mb-3">
            Writing
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-(--text-primary) mb-4">
            All Articles
          </h1>
          <p className="text-(--text-secondary) max-w-xl mx-auto">
            Practical writing on full stack engineering — architecture decisions,
            Spring Boot patterns, and lessons from distributed systems.
          </p>
        </div>

        {/* Posts grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch mb-20">
          {ALL_POSTS.map((post, i) => (
            <BlogCard key={post.slug} post={post} index={i} />
          ))}
        </div>

        {/* More coming soon — fills whitespace, avoids empty page feel */}
        <div className="rounded-2xl border border-dashed border-(--border) bg-(--bg-card) px-8 py-12 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-500/10 border border-blue-500/20 mb-5">
            <PenLine className="h-5 w-5 text-blue-400" aria-hidden />
          </div>
          <h2 className="text-xl font-bold text-(--text-primary) mb-2">
            More articles coming soon
          </h2>
          <p className="text-(--text-secondary) text-sm max-w-md mx-auto mb-6">
            I write about distributed systems, Java performance, cloud architecture,
            and lessons from production. New posts drop every few weeks.
          </p>
          <a
            href="mailto:maxd4637@gmail.com?subject=Blog%20notification"
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-400 hover:text-blue-300 border border-blue-500/30 hover:border-blue-400/50 rounded-lg px-4 py-2 transition-all duration-200 bg-blue-500/5 hover:bg-blue-500/10"
          >
            Notify me when new posts drop →
          </a>
        </div>
      </div>
    </div>
  );
}
