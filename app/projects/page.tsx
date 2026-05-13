import type { Metadata } from "next";
import { ProjectCard } from "@/components/shared/ProjectCard";
import { getProjectSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore Max Dell Thibodeau's backend engineering projects — microservices, REST APIs, distributed systems built with Java and Spring Boot.",
  openGraph: {
    title: "Projects | Max Dell Thibodeau",
    description:
      "Backend engineering projects — microservices, distributed systems, and cloud-native APIs.",
  },
};

const ALL_PROJECTS = [
  {
    id: "order-management",
    title: "Microservices Order Management System",
    description:
      "Built a distributed order processing system using Spring Boot microservices, RabbitMQ for async messaging, and PostgreSQL. Handles 10k+ transactions/day with high availability and fault tolerance. Deployed on Kubernetes with auto-scaling and health-check endpoints.",
    tags: ["Spring Boot", "RabbitMQ", "PostgreSQL", "Docker", "Kubernetes", "Java"],
    githubUrl: "https://github.com/maxdellthibodeau",
    detailsUrl: undefined,
    languages: ["Java", "SQL"],
  },
  {
    id: "logistics-api",
    title: "Real-Time Logistics Optimization API",
    description:
      "Designed a REST API for vehicle route optimization using VRP algorithms and geospatial data. Reduced delivery costs by 23% and improved fleet utilization across distributed logistics operations. Integrated with PostgreSQL PostGIS for spatial queries.",
    tags: ["Spring Boot", "PostgreSQL", "PostGIS", "REST API", "Algorithms", "AWS", "Java"],
    githubUrl: "https://github.com/maxdellthibodeau",
    detailsUrl: undefined,
    languages: ["Java", "SQL"],
  },
  {
    id: "auth-gateway",
    title: "Secure Auth Gateway",
    description:
      "Implemented an OAuth2 + JWT authentication gateway with Spring Security supporting SSO across 5 internal services. Includes token rotation, refresh token lifecycle management, rate limiting with Redis, and audit logging.",
    tags: ["Spring Security", "OAuth2", "JWT", "Java", "Redis", "Docker"],
    githubUrl: "https://github.com/maxdellthibodeau",
    detailsUrl: undefined,
    languages: ["Java"],
  },
  {
    id: "inventory-service",
    title: "Real-Time Inventory Service",
    description:
      "Event-driven inventory management service using Spring Boot and Apache Kafka. Processes stock updates in real time, emits inventory events consumed by downstream services, and maintains consistency using optimistic locking in PostgreSQL.",
    tags: ["Spring Boot", "Kafka", "PostgreSQL", "Java", "Docker"],
    githubUrl: "https://github.com/maxdellthibodeau",
    detailsUrl: undefined,
    languages: ["Java", "SQL"],
  },
  {
    id: "notification-engine",
    title: "Multi-Channel Notification Engine",
    description:
      "Designed a scalable notification dispatch system supporting email, SMS, and push via pluggable providers. Uses a priority queue backed by RabbitMQ to handle burst traffic and dead-letter queues for retry logic.",
    tags: ["Spring Boot", "RabbitMQ", "Java", "AWS SES", "Microservices"],
    githubUrl: "https://github.com/maxdellthibodeau",
    detailsUrl: undefined,
    languages: ["Java"],
  },
  {
    id: "reporting-api",
    title: "Financial Reporting API",
    description:
      "Built a high-performance reporting API aggregating transaction data across multiple services. Leveraged materialized views, scheduled refresh jobs, and pagination to serve complex reports under 200ms p99 latency.",
    tags: ["Spring Boot", "PostgreSQL", "Java", "REST API", "AWS RDS"],
    githubUrl: "https://github.com/maxdellthibodeau",
    detailsUrl: undefined,
    languages: ["Java", "SQL"],
  },
];

export default function ProjectsPage() {
  const schemas = ALL_PROJECTS.map((p) =>
    getProjectSchema(p.title, p.description, p.languages)
  );

  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-14 text-center">
            <p className="text-blue-400 text-sm font-mono font-medium tracking-widest uppercase mb-3">
              Portfolio
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold text-[var(--text-primary)] mb-4">
              All Projects
            </h1>
            <p className="text-[var(--text-secondary)] max-w-xl mx-auto">
              A collection of backend engineering work — from distributed order systems to auth
              infrastructure and real-time data pipelines.
            </p>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ALL_PROJECTS.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
