import { person } from "@/content/site"

/**
 * The address the site lives at. Search engines are told this is the one true
 * address for every page, so set the Vercel domain to match it.
 */
export const siteUrl = "https://rimaz-saththar.vercel.app"

export const siteTitle = `${person.name} | Portfolio · Backend & Distributed Systems`

export const siteDescription =
  "Rimaz Saththar's portfolio: co-founder of QuickBrix, backend and distributed systems engineer, and open-source contributor to OpenSSL, Jaeger and Sorbet. Projects with demos, screenshots and architecture, plus writing."

/** Structured data so search engines know the site belongs to this person. */
export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: person.name,
        url: siteUrl,
        image: `${siteUrl}/rimaz-saththar.jpg`,
        jobTitle: "Backend & Distributed Systems Engineer",
        description: person.intro,
        worksFor: { "@type": "Organization", name: "QuickBrix" },
        alumniOf: { "@type": "CollegeOrUniversity", name: "University of Westminster" },
        knowsAbout: ["Backend engineering", "Distributed systems", "Java", "Spring Boot", "Go", "PostgreSQL", "Redis", "Apache Kafka", "Open source"],
        sameAs: Object.values(person.links).map((l) => l.href),
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: `${person.name} · Portfolio`,
        publisher: { "@id": `${siteUrl}/#person` },
      },
    ],
  }
}
