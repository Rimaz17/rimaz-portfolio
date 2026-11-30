"use client"

import { useCallback, useEffect, useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { GlassDialog } from "@/components/site/GlassDialog"
import type { Shot } from "@/content/site"
import { cn } from "@/lib/utils"

/**
 * Screenshots in a grid: desktop shots two to a row, phone shots in a row of
 * their own. Any shot opens in a viewer with previous / next and arrow keys.
 */
export function Gallery({ shots, project }: { shots: Shot[]; project: string }) {
  const [index, setIndex] = useState<number | null>(null)
  const desktop = shots.filter((s) => s.device !== "phone")
  const phone = shots.filter((s) => s.device === "phone")
  const ordered = [...desktop, ...phone]
  const count = shots.length

  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + count) % count)),
    [count],
  )

  useEffect(() => {
    if (index === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1)
      if (e.key === "ArrowLeft") step(-1)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [index, step])

  const current = index === null ? null : ordered[index]

  return (
    <>
      {desktop.length > 0 ? (
        <ul className={cn("grid gap-4", desktop.length > 1 && "sm:grid-cols-2")}>
          {desktop.map((s, i) => (
            <li key={s.src} className={cn(desktop.length % 2 === 1 && i === 0 && desktop.length > 1 && "sm:col-span-2")}>
              <ShotButton shot={s} onOpen={() => setIndex(i)} />
            </li>
          ))}
        </ul>
      ) : null}

      {phone.length > 0 ? (
        <ul className={cn("grid grid-cols-2 gap-4 sm:grid-cols-4", desktop.length > 0 && "mt-4")}>
          {phone.map((s, i) => (
            <li key={s.src}>
              <ShotButton shot={s} onOpen={() => setIndex(desktop.length + i)} phone />
            </li>
          ))}
        </ul>
      ) : null}

      <GlassDialog
        open={current !== null}
        onClose={() => setIndex(null)}
        label={current ? `${project} screenshot: ${current.caption}` : "Screenshot"}
        tone="dark"
        className="w-[min(100vw-2rem,78rem)]"
      >
        {current ? (
          <div className="p-4 pt-16 sm:p-6 sm:pt-16">
            <div className={cn("relative mx-auto", current.device === "phone" ? "max-w-sm" : "")}>
              <Image
                src={current.src}
                alt={current.alt}
                width={current.width}
                height={current.height}
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="mx-auto max-h-[70dvh] w-auto rounded-xl object-contain"
                priority
              />
            </div>
            <div className="mt-5 flex items-center justify-between gap-4">
              <p className="text-sm text-white/80">{current.caption}</p>
              {ordered.length > 1 ? (
                <div className="flex shrink-0 items-center gap-2">
                  <span className="mr-2 font-mono text-xs text-white/60">
                    {index! + 1} / {ordered.length}
                  </span>
                  <button type="button" onClick={() => step(-1)} aria-label="Previous screenshot" className="grid size-10 place-items-center rounded-xl bg-white/10 hover:bg-white/20">
                    <ChevronLeft className="size-4" aria-hidden />
                  </button>
                  <button type="button" onClick={() => step(1)} aria-label="Next screenshot" className="grid size-10 place-items-center rounded-xl bg-white/10 hover:bg-white/20">
                    <ChevronRight className="size-4" aria-hidden />
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        ) : null}
      </GlassDialog>
    </>
  )
}

function ShotButton({ shot, onOpen, phone }: { shot: Shot; onOpen: () => void; phone?: boolean }) {
  return (
    <figure>
      <button
        type="button"
        onClick={onOpen}
        className="glass group block w-full overflow-hidden rounded-[1.25rem] p-1.5 text-left transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] hover:-translate-y-1"
        aria-label={`Open screenshot: ${shot.caption}`}
      >
        <span
          className="relative block overflow-hidden rounded-[0.9rem] bg-white"
          // Wide shots keep their own shape; tall ones are cropped from the top.
          style={{ aspectRatio: phone ? "9 / 19" : String(Math.max(shot.width / shot.height, 1.6)) }}
        >
          <Image
            src={shot.src}
            alt={shot.alt}
            fill
            sizes={phone ? "(max-width: 640px) 50vw, 280px" : "(max-width: 640px) 100vw, 580px"}
            className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.02]"
          />
        </span>
      </button>
      <figcaption className="mt-2.5 px-1 text-sm text-muted-foreground">{shot.caption}</figcaption>
    </figure>
  )
}
