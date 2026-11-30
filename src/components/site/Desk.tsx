"use client"

import { useEffect, useMemo, useState, useSyncExternalStore, type ReactNode } from "react"
import { useRouter } from "next/navigation"
import { useLenis } from "lenis/react"
import GlassFolder, { type FolderFile, type GlassFolderProps } from "@/components/ui/glass-folder-cards"
import { GlassDialog } from "@/components/site/GlassDialog"
import { about, experience, openSource, projects, writing } from "@/content/site"
import { cn } from "@/lib/utils"

type Note = { kind: "experience"; id: (typeof experience)[number]["id"] } | { kind: "about"; id: AboutNote }
type AboutNote = "bio" | "education" | "recognition" | "toolbox"

const FOLDER_MAX = 340

function subscribe(onChange: () => void) {
  window.addEventListener("resize", onChange)
  return () => window.removeEventListener("resize", onChange)
}

/** Folders are 340px wide, or narrower on phones so they never overflow. */
function useFolderWidth() {
  return useSyncExternalStore(
    subscribe,
    () => Math.min(FOLDER_MAX, Math.max(260, window.innerWidth - 48)),
    () => FOLDER_MAX,
  )
}

type FolderSpec = Omit<GlassFolderProps, "files" | "onFileSelect"> & {
  key: string
  files: FolderFile[]
  onSelect: (index: number) => void
}

/**
 * The desk: one glass folder per part of the portfolio. Opening a folder fans
 * out its files; a project file opens its page, a note opens in Quick Look,
 * and open-source and writing files go straight to the source.
 */
export function Desk() {
  const router = useRouter()
  const lenis = useLenis()
  const width = useFolderWidth()
  const [note, setNote] = useState<Note | null>(null)
  const [openKey, setOpenKey] = useState<string | null>(null)

  const featured = projects.filter((p) => p.featured)
  const side = projects.filter((p) => !p.featured)

  useEffect(() => {
    projects.forEach((p) => router.prefetch(`/projects/${p.slug}`))
  }, [router])

  const toIndex = () => lenis?.scrollTo("#projects", { offset: -24 })

  const folders = useMemo<FolderSpec[]>(
    () => [
      {
        key: "projects",
        label: "Projects",
        tone: "dark",
        art: "ember",
        seed: 11,
        labelPlacement: "top-right",
        action: "more",
        maxVisible: 5,
        openStack: 36,
        menu: [{ label: "See all nine projects", onSelect: toIndex }],
        files: featured.map((p) => ({ name: p.name, meta: p.kind, image: p.cover.image, art: p.cover.art })),
        onSelect: (i) => router.push(`/projects/${featured[i].slug}`),
      },
      {
        key: "experience",
        label: "Experience",
        tone: "light",
        art: "aurora",
        seed: 3,
        action: "none",
        files: experience.map((e) => ({ name: e.id === "qa" ? "Freelance QA" : e.org, meta: e.period })),
        onSelect: (i) => setNote({ kind: "experience", id: experience[i].id }),
      },
      {
        key: "open-source",
        label: "Open source",
        tone: "dark",
        art: "verdant",
        seed: 7,
        labelPlacement: "top-right",
        action: "none",
        maxVisible: 6,
        openStack: 34,
        meta: `${openSource.filter((c) => c.status === "Merged").length} merged · 1 approved`,
        files: openSource.map((c) => ({ name: `${c.project} ${c.pr}`, meta: `${c.language} · ${c.status}`, href: c.href })),
        onSelect: () => {},
      },
      {
        key: "side-projects",
        label: "More projects",
        tone: "light",
        art: "glacier",
        seed: 5,
        action: "more",
        menu: [{ label: "See all nine projects", onSelect: toIndex }],
        files: side.map((p) => ({ name: p.name, meta: p.kind, image: p.cover.image, art: p.cover.art })),
        onSelect: (i) => router.push(`/projects/${side[i].slug}`),
      },
      {
        key: "writing",
        label: "Writing",
        tone: "light",
        art: "dusk",
        seed: 9,
        labelPlacement: "top-left",
        action: "none",
        meta: `${writing.length} articles`,
        files: writing.map((a) => ({ name: a.short, meta: a.read, href: a.href })),
        onSelect: () => {},
      },
      {
        key: "about",
        label: "About",
        tone: "light",
        art: "none",
        labelPlacement: "top-left",
        action: "none",
        files: [
          { name: "About me", meta: "Bio" },
          { name: "Education", meta: "3 entries" },
          { name: "Recognition", meta: "2026" },
          { name: "Toolbox", meta: "Skills" },
        ],
        onSelect: (i) => setNote({ kind: "about", id: (["bio", "education", "recognition", "toolbox"] as const)[i] }),
      },
    ],
    // The folder list is static; only the navigation helpers change identity.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [router, lenis],
  )

  return (
    <section id="desk" aria-label="Desk" className="relative">
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-end justify-items-center gap-x-14 gap-y-24 px-6 pb-10 pt-28 md:grid-cols-2 xl:grid-cols-3">
        {folders.map(({ key, files, onSelect, ...folder }, i) => (
          <div key={key} className={cn("relative", openKey === key && "z-20")}>
            <GlassFolder
              {...folder}
              files={files}
              width={width}
              appearDelay={(i % 3) * 140}
              onOpenChange={(open) => setOpenKey(open ? key : (k) => (k === key ? null : k))}
              onFileSelect={(_, index) => onSelect(index)}
            />
          </div>
        ))}
      </div>
      <p className="pb-6 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
        Hover to lean · Click to open · Pick a file
      </p>

      <QuickLook note={note} onClose={() => setNote(null)} />
    </section>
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
        <ul className="mt-6 space-y-3">
          {e.points.map((p) => (
            <li key={p} className="flex gap-3 leading-relaxed">
              <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-foreground/40" aria-hidden />
              {p}
            </li>
          ))}
        </ul>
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
          <ul className="mt-5 space-y-3">
            {about.recognition.map((r) => (
              <li key={r} className="flex gap-3 leading-relaxed">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-foreground/40" aria-hidden />
                {r}
              </li>
            ))}
          </ul>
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
