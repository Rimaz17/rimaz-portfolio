"use client"

import { useRef, useState } from "react"
import { Play } from "lucide-react"

/**
 * The project's demo, played right here: a glass frame around the native
 * player, with English captions on by default and a large play key before
 * the first play.
 */
export function VideoPlayer({
  src,
  poster,
  captions,
  title,
  duration,
}: {
  src: string
  poster?: string
  captions?: string
  title: string
  duration: string
}) {
  const ref = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)

  return (
    <figure className="glass overflow-hidden rounded-[1.6rem] p-2 sm:p-3">
      <div className="relative overflow-hidden rounded-[1.15rem] bg-black">
        <video
          ref={ref}
          className="aspect-video w-full"
          // Without a poster, start at one second so the frame isn't black.
          src={poster ? src : `${src}#t=1`}
          poster={poster}
          controls={started}
          preload="metadata"
          playsInline
          onPlay={() => setStarted(true)}
          aria-label={`${title} demo video`}
        >
          {captions ? <track kind="captions" src={captions} srcLang="en" label="English" default /> : null}
        </video>
        {!started ? (
          <button
            type="button"
            onClick={() => {
              setStarted(true)
              void ref.current?.play()
            }}
            className="group absolute inset-0 grid place-items-center bg-gradient-to-t from-black/45 via-black/10 to-transparent"
            aria-label={`Play the ${title} demo (${duration})`}
          >
            <span className="key-milk !h-16 !w-16 !justify-center !rounded-[1.25rem] !p-0 transition-transform group-hover:scale-105">
              <Play className="size-6 translate-x-0.5 fill-current" aria-hidden />
            </span>
          </button>
        ) : null}
      </div>
      <figcaption className="flex items-center justify-between px-2 pb-1 pt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
        <span>Demo · {duration}</span>
        <span>{captions ? "English captions" : "No narration captions"}</span>
      </figcaption>
    </figure>
  )
}
