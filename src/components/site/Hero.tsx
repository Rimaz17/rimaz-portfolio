"use client"

import { useRef } from "react"
import { ArrowUpRight, Mail } from "lucide-react"
import { gsap, useGSAP } from "@/lib/gsap"
import { person } from "@/content/site"

export function Hero() {
  const ref = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-hero]", {
          y: 18,
          opacity: 0,
          filter: "blur(6px)",
          duration: 1,
          ease: "power3.out",
          stagger: 0.08,
          clearProps: "filter",
        })
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  return (
    <section ref={ref} className="mx-auto flex max-w-3xl flex-col items-center px-6 pb-10 pt-24 text-center sm:pt-32">
      <p data-hero className="glass inline-flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 text-[13px] text-muted-foreground">
        <span className="key-dark !h-7 !rounded-full !px-2.5 font-mono !text-[11px] tracking-wider">RS</span>
        {person.status}
      </p>

      <h1 data-hero className="mt-8 text-5xl font-semibold tracking-[-0.035em] sm:text-7xl">
        {person.name}
      </h1>
      <p data-hero className="mt-4 text-lg text-muted-foreground sm:text-xl">
        {person.role}
      </p>
      <p data-hero className="mt-6 max-w-[56ch] leading-relaxed text-foreground/80">
        {person.intro}
      </p>

      <div data-hero className="mt-9 flex flex-wrap justify-center gap-3">
        <a href={`mailto:${person.email}`} className="key-dark">
          <Mail className="size-4" aria-hidden />
          Email me
        </a>
        <a href={person.links.github.href} target="_blank" rel="noopener noreferrer" className="key-milk">
          GitHub
          <ArrowUpRight className="size-4 opacity-60" aria-hidden />
        </a>
        <a href={person.links.linkedin.href} target="_blank" rel="noopener noreferrer" className="key-milk">
          LinkedIn
          <ArrowUpRight className="size-4 opacity-60" aria-hidden />
        </a>
      </div>
    </section>
  )
}
