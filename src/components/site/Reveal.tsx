"use client"

import { useRef, type ReactNode } from "react"
import { gsap, useGSAP } from "@/lib/gsap"

/**
 * Fades its children up as they enter the viewport, every time they scroll
 * back into view from below. The animation only runs when motion is allowed.
 */
export function Reveal({
  children,
  className,
  stagger = 0,
}: {
  children: ReactNode
  className?: string
  /** Animate direct children one after another instead of the block as a whole. */
  stagger?: number
}) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const targets = stagger ? Array.from(el.children) : [el]
        gsap.from(targets, {
          y: 22,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger,
          // Replays: reset once the block is scrolled back below the fold,
          // play again when it comes up into view.
          scrollTrigger: { trigger: el, start: "top 88%", toggleActions: "play none none reset" },
        })
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
