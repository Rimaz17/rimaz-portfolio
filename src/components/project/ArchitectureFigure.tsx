"use client"

import { useState } from "react"
import Image from "next/image"
import { Maximize2 } from "lucide-react"
import { GlassDialog } from "@/components/site/GlassDialog"
import { ArchitectureDiagram } from "@/components/project/ArchitectureDiagram"
import type { Architecture } from "@/content/site"

/** The architecture diagram in a glass frame, with a full-size view on demand. */
export function ArchitectureFigure({ architecture, project }: { architecture: Architecture; project: string }) {
  const [open, setOpen] = useState(false)

  const art =
    architecture.kind === "image" ? (
      <Image
        src={architecture.src}
        alt={architecture.alt}
        width={architecture.width}
        height={architecture.height}
        sizes="(max-width: 1180px) 100vw, 1120px"
        className="h-auto w-full rounded-[1rem]"
      />
    ) : (
      <div className="rounded-[1rem] bg-white/70 p-4 sm:p-8">
        <ArchitectureDiagram spec={architecture.spec} title={architecture.alt} />
      </div>
    )

  return (
    <figure>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="glass group relative block w-full overflow-hidden rounded-[1.4rem] p-2 text-left"
        aria-label={`View the ${project} architecture full size`}
      >
        {art}
        <span className="key-milk pointer-events-none absolute right-4 top-4 !h-9 !px-3 !text-xs opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          <Maximize2 className="size-3.5" aria-hidden />
          Full size
        </span>
      </button>
      {architecture.kind === "diagram" ? (
        <figcaption className="mt-3 px-1 text-sm text-muted-foreground">Diagram drawn from the project&apos;s code and README.</figcaption>
      ) : null}

      <GlassDialog
        open={open}
        onClose={() => setOpen(false)}
        label={`${project} architecture`}
        className="w-[min(100vw-2rem,90rem)]"
      >
        <div className="overflow-x-auto p-4 pt-16 sm:p-6 sm:pt-16" data-lenis-prevent>
          <div className="min-w-[860px]">{art}</div>
        </div>
      </GlassDialog>
    </figure>
  )
}
