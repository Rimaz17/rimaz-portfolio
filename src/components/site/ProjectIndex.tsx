import Image from "next/image"
import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { projects } from "@/content/site"
import { Reveal } from "@/components/site/Reveal"

// Flat stand-ins for the generated art, for projects with no interface to show.
const ART_SWATCH: Record<string, string> = {
  ember: "linear-gradient(135deg,#07090c 0%,#16252c 35%,#a3201a 70%,#ef4a2b 100%)",
  verdant: "linear-gradient(135deg,#070b08 0%,#173024 40%,#a7843a 80%,#e9cf87 100%)",
}

/** Every project in one list, like a Finder window in list view. */
export function ProjectIndex() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="mx-auto max-w-[1180px] px-6 py-24">
      <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="projects-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">
            All projects
          </h2>
          <p className="mt-2 text-muted-foreground">Nine systems, each with its code, screenshots and architecture.</p>
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">{projects.length} items</p>
      </Reveal>

      <Reveal className="glass overflow-hidden rounded-[1.4rem]">
        <div className="hidden grid-cols-[minmax(0,2.2fr)_minmax(0,1fr)_minmax(0,1.6fr)_4rem_1.5rem] gap-6 border-b border-black/[0.06] px-6 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground md:grid">
          <span>Name</span>
          <span>Kind</span>
          <span>Built with</span>
          <span>Year</span>
          <span />
        </div>
        <ul>
          {projects.map((p) => (
            <li key={p.slug} className="border-b border-black/[0.06] last:border-b-0">
              <Link
                href={`/projects/${p.slug}`}
                className="group grid grid-cols-[3.5rem_minmax(0,1fr)_1.5rem] items-center gap-4 px-4 py-4 transition-colors hover:bg-white/80 focus-visible:bg-white/80 md:grid-cols-[minmax(0,2.2fr)_minmax(0,1fr)_minmax(0,1.6fr)_4rem_1.5rem] md:gap-6 md:px-6"
              >
                <span className="flex min-w-0 items-center gap-4 max-md:contents">
                  <span className="relative block h-10 w-14 shrink-0 overflow-hidden rounded-lg ring-1 ring-black/10">
                    {p.cover.image ? (
                      <Image src={p.cover.image} alt="" fill sizes="56px" className="object-cover object-top" />
                    ) : (
                      <span className="absolute inset-0" style={{ background: ART_SWATCH[p.cover.art ?? "ember"] }} />
                    )}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-medium">{p.name}</span>
                    <span className="block truncate text-sm text-muted-foreground">{p.tagline}</span>
                  </span>
                </span>
                <span className="hidden text-sm text-muted-foreground md:block">{p.kind}</span>
                <span className="hidden truncate font-mono text-xs text-muted-foreground md:block">
                  {p.stack.slice(0, 3).join(" · ")}
                </span>
                <span className="hidden font-mono text-xs text-muted-foreground md:block">{p.year}</span>
                <ChevronRight
                  className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                  aria-hidden
                />
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}
