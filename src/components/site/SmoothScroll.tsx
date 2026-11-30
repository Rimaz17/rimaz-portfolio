"use client"

import { type LenisRef, ReactLenis, useLenis } from "lenis/react"
import { useEffect, useRef } from "react"
import { gsap, ScrollTrigger } from "@/lib/gsap"

function ScrollTriggerSync() {
  useLenis(ScrollTrigger.update)
  return null
}

/**
 * Lenis on the root element, advanced by GSAP's ticker so smooth scroll and
 * ScrollTrigger share one frame. Lenis already turns smoothing off for
 * visitors who prefer reduced motion.
 */
export function SmoothScroll() {
  const lenisRef = useRef<LenisRef>(null)

  useEffect(() => {
    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000)
    }
    gsap.ticker.add(update)
    gsap.ticker.lagSmoothing(0)
    return () => gsap.ticker.remove(update)
  }, [])

  return (
    <ReactLenis root options={{ autoRaf: false, lerp: 0.12 }} ref={lenisRef}>
      <ScrollTriggerSync />
    </ReactLenis>
  )
}
