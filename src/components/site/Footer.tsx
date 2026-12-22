import { ArrowUpRight, Mail } from "lucide-react"
import { person } from "@/content/site"
import { Reveal } from "@/components/site/Reveal"

export function Footer() {
  const links = [{ label: "CV", href: person.cv }, ...Object.values(person.links)]
  return (
    <footer className="mx-auto max-w-[1180px] px-6 pb-36 pt-8">
      <Reveal className="glass flex flex-col items-start justify-between gap-8 rounded-[1.6rem] p-8 sm:flex-row sm:items-end sm:p-10">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Let&apos;s build something that holds.</h2>
          <p className="mt-3 max-w-[48ch] text-muted-foreground">
            A backend role, an open-source idea, or a system that keeps falling over: my inbox is open.
          </p>
        </div>
        <a href={`mailto:${person.email}`} className="key-dark shrink-0">
          <Mail className="size-4" aria-hidden />
          {person.email}
        </a>
      </Reveal>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 px-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
        <span>
          {person.name} · {person.location} · 2026
        </span>
        <ul className="flex flex-wrap gap-5">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
              >
                {l.label}
                <ArrowUpRight className="size-3" aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
