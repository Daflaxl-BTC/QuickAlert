'use client'

import { useState } from 'react'
import type { YouTubeVideo } from '@/lib/youtube'
import { youtubeWatchUrl } from '@/lib/youtube'

/**
 * YouTube-Video per Zwei-Klick-Loesung: Vor dem Klick zeigt die Seite nur das lokale
 * Vorschaubild, es fliessen keine Daten an YouTube. Nach dem Klick laedt der Player
 * von youtube-nocookie.com (erweiterter Datenschutzmodus). Siehe /datenschutz.
 */
export default function YouTubeEmbed({
  video,
  hint = 'Beim Abspielen lädt YouTube (Google). Mehr dazu im Datenschutz.',
  showCaption = true,
}: {
  video: YouTubeVideo
  hint?: string
  showCaption?: boolean
}) {
  const [active, setActive] = useState(false)

  return (
    <figure className="overflow-hidden rounded-3xl border border-white/10 bg-[#0f1015]">
      <div className="relative aspect-video w-full bg-black">
        {active ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setActive(true)}
            className="group absolute inset-0 h-full w-full"
            aria-label={`Video abspielen: ${video.title}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={video.poster} alt="" className="h-full w-full object-cover" loading="lazy" decoding="async" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F5A623] shadow-2xl transition-transform duration-300 group-hover:scale-110">
                <svg className="ml-1 h-6 w-6 text-[#0b0c0f]" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M8 5.14v13.72c0 .8.87 1.3 1.56.89l11.2-6.86a1.04 1.04 0 0 0 0-1.78L9.56 4.25C8.87 3.84 8 4.34 8 5.14Z" />
                </svg>
              </span>
            </span>
            <span className="absolute inset-x-0 bottom-0 bg-black/70 px-4 py-2 text-left text-xs text-zinc-300">{hint}</span>
          </button>
        )}
      </div>
      {showCaption && (
        <figcaption className="px-5 py-4">
          <p className="font-semibold text-white">{video.title}</p>
          <p className="mt-1 text-sm leading-relaxed text-zinc-400">{video.description}</p>
          <a
            href={youtubeWatchUrl(video.id)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex min-h-[32px] items-center text-sm font-semibold text-[#F5A623] hover:text-white"
          >
            Auf YouTube ansehen
          </a>
        </figcaption>
      )}
    </figure>
  )
}
