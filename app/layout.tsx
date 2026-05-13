import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Toaster } from "@/components/ui/toaster";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getPersonSchema, getWebSiteSchema } from "@/lib/schema";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://maxdellthibodeau.dev"),
  title: {
    default: "Max Dell Thibodeau | Java Backend Engineer — New York",
    template: "%s | Max Dell Thibodeau",
  },
  description:
    "Senior Java Backend Engineer specializing in Spring Boot, microservices, and cloud-native systems. Based in New York.",
  keywords: [
    "Java Backend Engineer",
    "Spring Boot",
    "Microservices",
    "REST API",
    "PostgreSQL",
    "Docker",
    "Kubernetes",
    "AWS",
    "New York",
    "Software Engineer",
  ],
  authors: [{ name: "Max Dell Thibodeau" }],
  creator: "Max Dell Thibodeau",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://maxdellthibodeau.dev",
    siteName: "Max Dell Thibodeau",
    title: "Max Dell Thibodeau | Java Backend Engineer — New York",
    description:
      "Senior Java Backend Engineer specializing in Spring Boot, microservices, and cloud-native systems. Based in New York.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Max Dell Thibodeau — Java Backend Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Max Dell Thibodeau | Java Backend Engineer — New York",
    description:
      "Senior Java Backend Engineer specializing in Spring Boot, microservices, and cloud-native systems.",
    images: ["/og-image.png"],
    creator: "@maxdthibodeau",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const personSchema = getPersonSchema();
  const websiteSchema = getWebSiteSchema();

  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange={false}
        >
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
