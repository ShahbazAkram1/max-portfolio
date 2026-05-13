import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";

const STATIC_POSTS = [
  {
    slug: "idempotent-rest-apis",
    slugAsParams: "idempotent-rest-apis",
    title: "Designing Idempotent REST APIs in Spring Boot",
    description:
      "Idempotency is a critical property for building reliable APIs. Learn how to implement idempotent endpoints in Spring Boot using idempotency keys and database-backed deduplication.",
    date: "2025-03-18",
    tags: ["Backend", "Spring Boot", "REST APIs"],
    readTime: "8 min read",
  },
  {
    slug: "rabbitmq-vs-kafka",
    slugAsParams: "rabbitmq-vs-kafka",
    title: "RabbitMQ vs Kafka: Which Should You Choose?",
    description:
      "A practical comparison of RabbitMQ and Apache Kafka for Java developers. Covers throughput, delivery guarantees, use cases, and when to reach for each in a microservices architecture.",
    date: "2025-02-05",
    tags: ["Architecture", "Messaging", "Microservices"],
    readTime: "6 min read",
  },
  {
    slug: "jwt-vs-session-auth",
    slugAsParams: "jwt-vs-session-auth",
    title: "JWT vs Session Auth: A Practical Comparison",
    description:
      "Stateless JWTs or server-side sessions — which is right for your Spring Boot application? This post breaks down the security trade-offs, scalability implications, and implementation patterns.",
    date: "2025-01-14",
    tags: ["Security", "Spring Security", "Authentication"],
    readTime: "5 min read",
  },
];

type VelitePost = (typeof STATIC_POSTS)[0] & { body?: string };

interface PageProps {
  readonly params: Promise<{ slug: string }>;
}

async function loadPosts(): Promise<VelitePost[]> {
  try {
    return (await import("@/.velite/posts.json")).default as VelitePost[];
  } catch {
    return STATIC_POSTS;
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const posts = await loadPosts();
  const post = posts.find((p) => p.slugAsParams === slug);

  if (!post) return { title: "Post Not Found" };

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

export async function generateStaticParams() {
  const posts = await loadPosts();
  return posts.map((post) => ({ slug: post.slugAsParams }));
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const posts = await loadPosts();
  const post = posts.find((p) => p.slugAsParams === slug);

  if (!post) notFound();

  let mdxCode: string | null = post.body ?? null;
  let MDXRenderer: React.ComponentType<{ code: string }> | null = null;

  if (mdxCode) {
    const { MDXContent } = await import("@/components/shared/MdxContent");
    MDXRenderer = MDXContent;
  }

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-(--text-muted) hover:text-blue-400 transition-colors mb-10"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back to Blog
        </Link>

        <header className="mb-10">
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="default">
                {tag}
              </Badge>
            ))}
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-(--text-primary) mb-4 leading-tight">
            {post.title}
          </h1>

          <p className="text-(--text-secondary) text-lg mb-5 leading-relaxed">
            {post.description}
          </p>

          <div className="flex items-center gap-5 text-sm text-(--text-muted) pb-6 border-b border-(--border)">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" aria-hidden />
              {formatDate(post.date)}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" aria-hidden />
              {post.readTime}
            </span>
            <span className="text-(--text-muted)">
              By{" "}
              <span className="text-blue-400 font-medium">Maximilian Dell-Thibodeau</span>
            </span>
          </div>
        </header>

        <article className="prose-portfolio">
          {MDXRenderer && mdxCode ? (
            <MDXRenderer code={mdxCode} />
          ) : (
            <div className="text-(--text-secondary) text-sm italic py-8 text-center border border-dashed border-(--border) rounded-lg">
              Full MDX content renders after running{" "}
              <code className="text-blue-400">npm run build</code> with Velite.
            </div>
          )}
        </article>

        <div className="mt-16 pt-8 border-t border-(--border)">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-(--text-muted) hover:text-blue-400 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            All Articles
          </Link>
        </div>
      </div>
    </div>
  );
}
