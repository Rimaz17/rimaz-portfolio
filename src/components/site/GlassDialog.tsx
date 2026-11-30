"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { X } from "lucide-react"
import { useLenis } from "lenis/react"
import { cn } from "@/lib/utils"

/**
 * A frosted panel on the native <dialog> element: focus moves into it, Escape
 * and the backdrop close it, and page scroll pauses while it is open.
 */
export function GlassDialog({
  open,
  onClose,
  label,
  children,
  className,
  tone = "light",
}: {
  open: boolean
  onClose: () => void
  /** Accessible name for the dialog. */
  label: string
  children: ReactNode
  className?: string
  tone?: "light" | "dark"
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const lenis = useLenis()

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) {
      d.showModal()
      lenis?.stop()
    } else if (!open && d.open) {
      d.close()
    }
  }, [open, lenis])

  // Never leave the page unscrollable if the dialog unmounts while open.
  useEffect(() => () => lenis?.start(), [lenis])

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={() => {
        lenis?.start()
        onClose()
      }}
      onClick={(e) => {
        // A click on the dialog element itself is a click on the backdrop.
        if (e.target === e.currentTarget) onClose()
      }}
      className={cn(
        "gd-dialog fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[min(100vw-2rem,40rem)] overflow-hidden rounded-[1.6rem] p-0 text-foreground",
        tone === "dark" ? "gd-dark" : "glass",
        className,
      )}
    >
      <div className="relative max-h-[calc(100dvh-2rem)] overflow-y-auto" data-lenis-prevent>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className={cn(
            "absolute right-4 top-4 z-10 grid size-9 place-items-center rounded-xl transition-colors",
            tone === "dark" ? "bg-white/10 text-white hover:bg-white/20" : "bg-black/[0.05] hover:bg-black/10",
          )}
        >
          <X className="size-4" aria-hidden />
        </button>
        {children}
      </div>
    </dialog>
  )
}
