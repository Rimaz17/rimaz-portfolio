"use client"

import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react"
import { useRouter } from "next/navigation"
import { useLenis } from "lenis/react"
import { ArrowUpRight } from "lucide-react"
import GlassFolder, { type FolderFile, type GlassFolderProps } from "@/components/ui/glass-folder-cards"
import { GlassDialog } from "@/components/site/GlassDialog"
import { about, experience, openSource, projects, writing } from "@/content/site"
import { cn } from "@/lib/utils"

type AboutNote = "bio" | "education" | "recognition" | "toolbox"
type Note =
  | { kind: "experience"; id: (typeof experience)[number]["id"] }
  | { kind: "oss"; index: number }
  | { kind: "about"; id: AboutNote }

const FOLDER_MAX = 340

function subscribe(onChange: () => void) {
  window.addEventListener("resize", onChange)
  return () => window.removeEventListener("resize", onChange)
}

const FOLDER_PHONE = 290

/** Folders are 340px wide on tablets and up, and a little smaller on phones. */
function useFolderWidth() {
  return useSyncExternalStore(
    subscribe,
    () => (window.innerWidth >= 640 ? FOLDER_MAX : Math.min(FOLDER_PHONE, Math.max(250, window.innerWidth - 64))),
    () => FOLDER_MAX,
  )
}

/**
 * The folder shows its last file in front, nearest the glass. Lists here are
 * written first-to-last, so they are reversed on the way in and indexes are
 * mapped back on the way out.
 */
function frontFirst<T>(items: readonly T[]) {
  return [...items].reverse()
}
const fromFront = (index: number, count: number) => count - 1 - index

type FolderSpec = Omit<GlassFolderProps, "files" | "onFileSelect"> & {
  key: string
  files: FolderFile[]
  /** What a tap on a file does, said in the hint under the open folder. */
  hint: string
  onSelect: (index: number) => void
}

const ABOUT_NOTES: { id: AboutNote; name: string; meta: string }[] = [
  { id: "bio", name: "About me", meta: "Bio" },
  { id: "education", name: "Education", meta: `${about.education.length} entries` },
  { id: "recognition", name: "Recognition", meta: "2026" },
  { id: "toolbox", name: "Toolbox", meta: "Skills" },
]

/**
 * The desk: one glass folder per part of the portfolio. Opening a folder fans
 * out its files, first file in front. A project file opens its page, writing
 * opens the article, and everything else opens in Quick Look.
 */
export function Desk() {
  const router = useRouter()
  const lenis = useLenis()
  const width = useFolderWidth()
  const [note, setNote] = useState<Note | null>(null)
  const [openKey, setOpenKey] = useState<string | null>(null)
  const [leanKey, setLeanKey] = useState<string | null>(null)
  // Extra space above the desk, added only while an open folder's cards
  // would otherwise rise into the hero.
  const [room, setRoom] = useState(0)
  const cells = useRef(new Map<string, HTMLDivElement>())
  const deskRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    projects.forEach((p) => router.prefetch(`/projects/${p.slug}`))
  }, [router])

  // Touch screens have no hover, so the folder in the middle of the screen
  // leans toward you instead.
  useEffect(() => {
    if (!window.matchMedia("(hover: none)").matches) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const key = (e.target as HTMLElement).dataset.folder ?? null
          if (e.isIntersecting) setLeanKey(key)
          else setLeanKey((k) => (k === key ? null : k))
        }
      },
      { rootMargin: "-42% 0px -42% 0px" },
    )
    cells.current.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const folders = useMemo<FolderSpec[]>(() => {
    const toIndex = () => lenis?.scrollTo("#projects", { offset: -24 })
    return [
      {
        key: "projects",
        label: "Projects",
        tone: "dark",
        art: "ember",
        seed: 11,
        labelPlacement: "top-right",
        action: "more",
        maxVisible: projects.length,
        openStack: 30,
        menu: [{ label: "See the full project list", onSelect: toIndex }],
        hint: "a card to see the project",
        files: frontFirst(projects).map((p) => ({ name: p.name, meta: p.kind, image: p.cover.image, art: p.cover.art })),
        onSelect: (i) => router.push(`/projects/${projects[fromFront(i, projects.length)].slug}`),
      },
      {
        key: "experience",
        label: "Experience",
        tone: "light",
        art: "aurora",
        seed: 3,
        action: "open",
        hint: "a card for the details",
        files: frontFirst(experience).map((e) => ({ name: e.id === "qa" ? "Freelance QA" : e.org, meta: e.period })),
        onSelect: (i) => setNote({ kind: "experience", id: experience[fromFront(i, experience.length)].id }),
      },
      {
        key: "open-source",
        label: "Open source",
        tone: "dark",
        art: "verdant",
        seed: 7,
        labelPlacement: "top-right",
        action: "open",
        maxVisible: openSource.length,
        openStack: 34,
        meta: `${openSource.filter((c) => c.status === "Merged").length} merged · 1 approved`,
        hint: "a card for the story behind the fix",
        files: frontFirst(openSource).map((c) => ({ name: `${c.project} ${c.pr}`, meta: `${c.language} · ${c.status}` })),
        onSelect: (i) => setNote({ kind: "oss", index: fromFront(i, openSource.length) }),
      },
      {
        key: "writing",
        label: "Writing",
        tone: "light",
        art: "dusk",
        seed: 9,
        labelPlacement: "top-left",
        action: "open",
        meta: `${writing.length} articles`,
        hint: "a card to read the article",
        files: frontFirst(writing).map((a) => ({ name: a.short, meta: a.read, href: a.href })),
        onSelect: () => {},
      },
      {
        key: "about",
        label: "About",
        tone: "light",
        art: "none",
        labelPlacement: "top-left",
        action: "open",
        hint: "a card to read it",
        files: frontFirst(ABOUT_NOTES).map((n) => ({ name: n.name, meta: n.meta })),
        onSelect: (i) => setNote({ kind: "about", id: ABOUT_NOTES[fromFront(i, ABOUT_NOTES.length)].id }),
      },
    ]
  }, [router, lenis])

  /** How far an open folder's top card rises above it, less the space already there. */
  const roomFor = (spec: FolderSpec, cell: HTMLDivElement | undefined) => {
    const shown = Math.min(spec.files.length, spec.maxVisible ?? 4)
    const k = width / 340
    // In folder units: the top card sits (shown - 1) * stack above the front one,
    // which starts 54 below the folder's top edge; 36px of air on top.
    const rise = ((shown - 1) * (spec.openStack ?? 30) - 54) * k + 36
    const cue = document.querySelector("[data-scroll-cue]")
    const folder = cell?.querySelector(".gf-root")
    if (rise <= 0 || !cue || !folder) return 0
    // Measure the padding as it is right now (it may be mid-transition), so the
    // gap is always the one the desk has without any extra room.
    const padding = deskRef.current ? parseFloat(getComputedStyle(deskRef.current).paddingTop) : 48
    const gap = folder.getBoundingClientRect().top - cue.getBoundingClientRect().bottom - (padding - 48)
    return Math.max(0, Math.ceil(rise - gap))
  }

  return (
    <section id="desk" aria-label="Desk" className="relative scroll-mt-8">
      <div
        ref={deskRef}
        className="mx-auto flex max-w-[1180px] flex-wrap items-end justify-center gap-x-14 gap-y-28 px-6 pb-16 motion-safe:transition-[padding] motion-safe:duration-700 motion-safe:ease-[cubic-bezier(.2,.8,.2,1)]"
        style={{ paddingTop: 48 + room }}
      >
        {folders.map((spec, i) => {
          const { key, files, onSelect, hint, ...folder } = spec
          return (
          <div
            key={key}
            data-folder={key}
            ref={(el) => {
              if (el) cells.current.set(key, el)
              else cells.current.delete(key)
            }}
            className={cn("relative", openKey === key && "z-20")}
          >
            <GlassFolder
              {...folder}
              files={files}
              width={width}
              lean={leanKey === key}
              appearDelay={(i % 3) * 140}
              onOpenChange={(open) => {
                setOpenKey(open ? key : (k) => (k === key ? null : k))
                setRoom(open ? roomFor(spec, cells.current.get(key)) : 0)
              }}
              onFileSelect={(_, index) => onSelect(index)}
            />
            {openKey === key ? (
              <p
                role="status"
                className="pointer-events-none absolute left-1/2 top-full mt-5 -translate-x-1/2 animate-in fade-in slide-in-from-top-1 whitespace-nowrap rounded-full bg-[#141416] px-4 py-2 text-[13px] font-medium text-white shadow-[0_12px_28px_-10px_rgb(0_0_0/0.55)] ring-1 ring-black/60 duration-500"
              >
                <span className="[@media(hover:none)]:hidden">Click</span>
                <span className="hidden [@media(hover:none)]:inline">Tap</span> {hint}
              </p>
            ) : null}
          </div>
          )
        })}
      </div>
      <p className="pb-6 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
        <span className="[@media(hover:none)]:hidden">Hover to lean · Click to open · Pick a card</span>
        <span className="hidden [@media(hover:none)]:inline">Tap a folder to open it · Pick a card</span>
      </p>

      <QuickLook note={note} onClose={() => setNote(null)} />
    </section>
  )
}

function Bullets({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-5 space-y-3">
      {items.map((p) => (
        <li key={p} className="flex gap-3 leading-relaxed">
          <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-foreground/40" aria-hidden />
          {p}
        </li>
      ))}
    </ul>
  )
}

function QuickLook({ note, onClose }: { note: Note | null; onClose: () => void }) {
  // Keep the last note on screen while the dialog animates closed.
  const [shown, setShown] = useState<Note | null>(note)
  if (note && note !== shown) setShown(note)

  let title = ""
  let body: ReactNode = null

  if (shown?.kind === "experience") {
    const e = experience.find((x) => x.id === shown.id)!
    title = e.role
    body = (
      <>
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
          {e.org} · {e.period}
        </p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight">{e.role}</h2>
        <p className="mt-2 text-muted-foreground">{e.summary}</p>
        <Bullets items={e.points} />
      </>
    )
  } else if (shown?.kind === "oss") {
    const c = openSource[shown.index]
    title = c.headline
    body = (
      <>
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">
          {c.project} · {c.language} · {c.when}
        </p>
        <h2 className="mt-3 text-2xl font-semibold leading-snug tracking-tight">{c.headline}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{c.note}</p>
        <dl className="mt-6 space-y-5">
          {(
            [
              ["The problem", c.story.problem],
              ["What I did", c.story.fix],
              ["Where it landed", c.story.result],
            ] as const
          ).map(([label, text]) => (
            <div key={label}>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">{label}</dt>
              <dd className="mt-1.5 leading-relaxed">{text}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-7 flex flex-wrap gap-2.5">
          <a href={c.href} target="_blank" rel="noopener noreferrer" className="key-dark !h-10 !text-[13px]">
            Pull request {c.pr}
            <ArrowUpRight className="size-3.5 opacity-70" aria-hidden />
          </a>
          <a href={c.issue} target="_blank" rel="noopener noreferrer" className="key-milk !h-10 !text-[13px]">
            The issue
            <ArrowUpRight className="size-3.5 opacity-60" aria-hidden />
          </a>
          {c.writeup ? (
            <a href={c.writeup} target="_blank" rel="noopener noreferrer" className="key-milk !h-10 !text-[13px]">
              Read the write-up
              <ArrowUpRight className="size-3.5 opacity-60" aria-hidden />
            </a>
          ) : null}
        </div>
      </>
    )
  } else if (shown?.kind === "about") {
    if (shown.id === "bio") {
      title = "About me"
      body = (
        <>
          <h2 className="text-2xl font-semibold tracking-tight">About me</h2>
          <div className="mt-5 space-y-4 leading-relaxed">
            {about.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </>
      )
    } else if (shown.id === "education") {
      title = "Education"
      body = (
        <>
          <h2 className="text-2xl font-semibold tracking-tight">Education</h2>
          <ol className="mt-5 divide-y divide-black/[0.07]">
            {about.education.map((e) => (
              <li key={e.title} className="py-4">
                <p className="font-medium">{e.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {e.org} · <span className="font-mono text-xs">{e.period}</span>
                </p>
              </li>
            ))}
          </ol>
        </>
      )
    } else if (shown.id === "recognition") {
      title = "Recognition"
      body = (
        <>
          <h2 className="text-2xl font-semibold tracking-tight">Recognition</h2>
          <Bullets items={about.recognition} />
        </>
      )
    } else {
      title = "Toolbox"
      body = (
        <>
          <h2 className="text-2xl font-semibold tracking-tight">Toolbox</h2>
          <dl className="mt-5 space-y-4">
            {Object.entries(about.toolbox).map(([group, items]) => (
              <div key={group}>
                <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">{group}</dt>
                <dd className="mt-2 flex flex-wrap gap-1.5">
                  {items.map((t) => (
                    <span key={t} className="rounded-lg bg-black/[0.05] px-2.5 py-1 text-sm">
                      {t}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </>
      )
    }
  }

  return (
    <GlassDialog open={note !== null} onClose={onClose} label={title || "Details"}>
      <div className="p-7 sm:p-9">{body}</div>
    </GlassDialog>
  )
}
