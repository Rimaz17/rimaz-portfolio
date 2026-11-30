import type { Metadata } from "next"
import type { ReactNode } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"
import { projectBySlug, projects } from "@/content/site"
import { Reveal } from "@/components/site/Reveal"
import { VideoPlayer } from "@/components/project/VideoPlayer"
import { Gallery } from "@/components/project/Gallery"
import { ArchitectureFigure } from "@/components/project/ArchitectureFigure"

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const p = projectBySlug(slug)
  if (!p) return {}
  return {
    title: p.name,
    description: `${p.tagline}. ${p.summary}`,
    openGraph: { title: `${p.name} · ${p.tagline}`, description: p.summary },
  }
}

function Section({ title, children, note }: { title: string; children: ReactNode; note?: string }) {
  return (
    <section className="mt-20">
      <Reveal className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
        {note ? <p className="text-sm text-muted-foreground">{note}</p> : null}
      </Reveal>
      <Reveal>{children}</Reveal>
    </section>
  )
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params
  const p = projectBySlug(slug)
  if (!p) notFound()

  const i = projects.indexOf(p)
  const prev = projects[(i - 1 + projects.length) % projects.length]
  const next = projects[(i + 1) % projects.length]

  return (
    <main className="mx-auto max-w-[1180px] px-6 pb-40 pt-8">
      <nav aria-label="Breadcrumb" className="flex items-center justify-between gap-4">
        <Link href="/" className="key-milk !h-10 !px-3.5">
          <ArrowLeft className="size-4" aria-hidden />
          Desk
        </Link>
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
          Project {i + 1} of {projects.length}
        </p>
      </nav>

      <Reveal stagger={0.08} className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">{p.kind}</p>
          <h1 className="mt-3 text-5xl font-semibold tracking-[-0.035em] sm:text-6xl">{p.name}</h1>
          <p className="mt-3 text-xl text-muted-foreground">{p.tagline}</p>
          <p className="mt-6 max-w-[62ch] leading-relaxed text-foreground/80">{p.summary}</p>
        </div>
        <div className="glass rounded-[1.4rem] p-6">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 text-sm">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Year</dt>
              <dd className="mt-1 font-medium">{p.year}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Role</dt>
              <dd className="mt-1 font-medium">{p.role}</dd>
            </div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {p.links.map((l, n) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className={n === 0 ? "key-dark !h-10 !text-[13px]" : "key-milk !h-10 !text-[13px]"}
              >
                {l.label}
                <ArrowUpRight className="size-3.5 opacity-70" aria-hidden />
              </a>
            ))}
          </div>
        </div>
      </Reveal>

      {p.video ? (
        <Reveal className="mt-14">
          <VideoPlayer src={p.video.src} poster={p.video.poster} captions={p.video.captions} title={p.name} duration={p.video.duration} />
        </Reveal>
      ) : null}

      <Reveal stagger={0.08} className="mt-14 grid gap-4 sm:grid-cols-3">
        {p.highlights.map((h) => (
          <div key={h.label} className="glass rounded-[1.25rem] p-6">
            <p className="text-3xl font-semibold tracking-tight">{h.value}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{h.label}</p>
          </div>
        ))}
      </Reveal>

      <Section title="What I built">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <ul className="glass space-y-4 rounded-[1.4rem] p-6 sm:p-8">
            {p.built.map((b) => (
              <li key={b} className="flex gap-3 leading-relaxed">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-foreground/40" aria-hidden />
                {b}
              </li>
            ))}
          </ul>
          <div className="glass rounded-[1.4rem] p-6 sm:p-8">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Built with</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <li key={s} className="rounded-lg bg-black/[0.05] px-2.5 py-1 text-sm">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {p.shots.length > 0 ? (
        <Section title="Screenshots" note={p.shotsNote}>
          <Gallery shots={p.shots} project={p.name} />
        </Section>
      ) : null}

      <Section title="Architecture">
        <ArchitectureFigure architecture={p.architecture} project={p.name} />
      </Section>

      <nav aria-label="More projects" className="mt-24 grid gap-4 sm:grid-cols-2">
        <Link href={`/projects/${prev.slug}`} className="glass group rounded-[1.4rem] p-6 transition-transform hover:-translate-y-0.5">
          <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden />
            Previous
          </span>
          <span className="mt-3 block text-xl font-semibold tracking-tight">{prev.name}</span>
          <span className="mt-1 block text-sm text-muted-foreground">{prev.tagline}</span>
        </Link>
        <Link href={`/projects/${next.slug}`} className="glass group rounded-[1.4rem] p-6 text-right transition-transform hover:-translate-y-0.5">
          <span className="flex items-center justify-end gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
            Next
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
          </span>
          <span className="mt-3 block text-xl font-semibold tracking-tight">{next.name}</span>
          <span className="mt-1 block text-sm text-muted-foreground">{next.tagline}</span>
        </Link>
      </nav>
    </main>
  )
}
