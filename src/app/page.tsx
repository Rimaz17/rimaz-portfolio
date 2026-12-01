import { Hero } from "@/components/site/Hero"
import { Desk } from "@/components/site/Desk"
import { ProjectIndex } from "@/components/site/ProjectIndex"
import { Footer } from "@/components/site/Footer"
import { personJsonLd } from "@/content/seo"

// A backslash followed by "u003c": the JSON escape for "<", built with
// fromCharCode so the backslash survives every editor and tool.
const LT_ESCAPE = String.fromCharCode(92) + "u003c"

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        // Static data from our own content file; "<" is escaped so the JSON can
        // never close the script tag early.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()).replace(/</g, LT_ESCAPE) }}
      />
      <Hero />
      <Desk />
      <ProjectIndex />
      <Footer />
    </main>
  )
}
