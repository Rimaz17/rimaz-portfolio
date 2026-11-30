import { Hero } from "@/components/site/Hero"
import { Desk } from "@/components/site/Desk"
import { ProjectIndex } from "@/components/site/ProjectIndex"
import { Footer } from "@/components/site/Footer"

export default function Home() {
  return (
    <main>
      <Hero />
      <Desk />
      <ProjectIndex />
      <Footer />
    </main>
  )
}
