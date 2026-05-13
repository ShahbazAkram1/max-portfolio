export interface PersonSchema {
  "@context": "https://schema.org";
  "@type": "Person";
  name: string;
  jobTitle: string;
  url: string;
  sameAs: string[];
  address: {
    "@type": "PostalAddress";
    addressLocality: string;
    addressRegion: string;
    addressCountry: string;
  };
  knowsAbout: string[];
}

export interface WebSiteSchema {
  "@context": "https://schema.org";
  "@type": "WebSite";
  name: string;
  url: string;
  description: string;
  author: { "@type": "Person"; name: string };
}

export interface ProjectSchema {
  "@context": "https://schema.org";
  "@type": "SoftwareApplication";
  name: string;
  description: string;
  applicationCategory: string;
  author: { "@type": "Person"; name: string };
  programmingLanguage: string[];
}

export function getPersonSchema(): PersonSchema {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Max Dell Thibodeau",
    jobTitle: "Senior Java Backend Engineer",
    url: "https://maxdellthibodeau.dev",
    sameAs: [
      "https://github.com/maxdellthibodeau",
      "https://linkedin.com/in/maxdellthibodeau",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "New York",
      addressRegion: "NY",
      addressCountry: "US",
    },
    knowsAbout: [
      "Java",
      "Spring Boot",
      "Microservices",
      "REST APIs",
      "PostgreSQL",
      "Docker",
      "Kubernetes",
      "AWS",
      "RabbitMQ",
      "Redis",
    ],
  };
}

export function getWebSiteSchema(): WebSiteSchema {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Max Dell Thibodeau | Java Backend Engineer",
    url: "https://maxdellthibodeau.dev",
    description:
      "Senior Java Backend Engineer specializing in Spring Boot, microservices, and cloud-native systems. Based in New York.",
    author: { "@type": "Person", name: "Max Dell Thibodeau" },
  };
}

export function getProjectSchema(
  name: string,
  description: string,
  languages: string[]
): ProjectSchema {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    description,
    applicationCategory: "DeveloperApplication",
    author: { "@type": "Person", name: "Max Dell Thibodeau" },
    programmingLanguage: languages,
  };
}
