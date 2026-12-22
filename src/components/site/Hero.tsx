"use client"

import { useRef } from "react"
import { ArrowUpRight, ChevronDown, FileText, Mail } from "lucide-react"
import { useLenis } from "lenis/react"
import { gsap, useGSAP } from "@/lib/gsap"
import { person } from "@/content/site"

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const lenis = useLenis()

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
        // A slow bob on the scroll cue, so it reads as "there's more below".
        gsap.to("[data-cue-arrow]", { y: 5, duration: 0.9, ease: "sine.inOut", repeat: -1, yoyo: true, delay: 1.2 })
      })
      return () => mm.revert()
    },
    { scope: ref },
  )

  const headline = person.headline.split(" | ")

  return (
    <section
      ref={ref}
      className="mx-auto flex max-w-4xl flex-col items-center px-6 pb-4 pt-12 text-center sm:pt-32"
    >
      <p data-hero className="glass inline-flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 text-[13px] text-muted-foreground">
        <span className="key-dark !h-7 !rounded-full !px-2.5 font-mono !text-[11px] tracking-wider">RS</span>
        {person.status}
      </p>

      <h1 data-hero className="mt-6 text-5xl font-semibold tracking-[-0.035em] sm:mt-8 sm:text-7xl">
        {person.name}
      </h1>
      {/* One line with separators on wide screens; stacked lines below that,
          so a separator never starts a wrapped line. */}
      <p data-hero className="mt-4 flex flex-col items-center gap-0.5 text-[15px] text-muted-foreground sm:mt-5 sm:gap-1 sm:text-lg xl:flex-row xl:gap-3">
        {headline.map((part, i) => (
          <span key={part} className="inline-flex items-center gap-3 xl:whitespace-nowrap">
            {i > 0 ? <span className="hidden h-4 w-[1.5px] rounded-full bg-foreground/45 xl:inline-block" aria-hidden /> : null}
            <span>{part}</span>
          </span>
        ))}
      </p>
      <p data-hero className="mt-5 max-w-[56ch] text-[15px] leading-relaxed text-foreground/80 sm:mt-6 sm:text-base">
        {person.intro}
      </p>

      <div data-hero className="mt-7 flex max-w-[17rem] flex-wrap justify-center gap-2 sm:mt-9 sm:max-w-none sm:gap-3 max-sm:[&>a]:!h-10 max-sm:[&>a]:!px-3.5 max-sm:[&>a]:!text-[13px]">
        <a href={`mailto:${person.email}`} className="key-dark">
          <Mail className="size-4" aria-hidden />
          Email me
        </a>
        <a href={person.cv} target="_blank" rel="noopener noreferrer" className="key-milk">
          <FileText className="size-4 opacity-60" aria-hidden />
          View CV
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

      <a
        data-hero
        data-scroll-cue
        href="#desk"
        onClick={(e) => {
          if (!lenis) return
          e.preventDefault()
          lenis.scrollTo("#desk", { offset: -32 })
        }}
        className="group mt-8 flex flex-col items-center gap-2 text-[13px] text-muted-foreground transition-colors hover:text-foreground sm:mt-14"
      >
        <span>Scroll to open the desk</span>
        <span className="glass grid size-9 place-items-center rounded-full">
          <ChevronDown data-cue-arrow className="size-4" aria-hidden />
        </span>
      </a>
    </section>
  )
}
