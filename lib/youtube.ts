/**
 * Erklaervideos auf dem QuickAlert-YouTube-Kanal (@quickalert_germany).
 *
 * Eingebunden per Zwei-Klick-Loesung (components/YouTubeEmbed.tsx): Bis zum Klick
 * laedt die Seite nur das lokale Vorschaubild aus /public/videos, keine Daten von
 * YouTube. Erst nach dem Klick wird der Player von youtube-nocookie.com geladen.
 *
 * Neues Video: Eintrag ergaenzen und das Vorschaubild (1280 x 720, JPG) unter
 * `poster` ablegen.
 */

import { SITE_URL } from '@/lib/seo'

export type YouTubeVideo = {
  /** YouTube-Video-ID */
  id: string
  title: string
  description: string
  /** ISO-8601-Dauer */
  duration: string
  uploadDate: string
  poster: string
}

export const YOUTUBE_VIDEOS = {
  panne: {
    id: 'WpKkrgX_99k',
    title: 'Panne auf der Autobahn: die richtige Reihenfolge in 7 Schritten',
    description:
      'Die Schritte, die der ADAC bei einer Panne auf der Autobahn empfiehlt: Warnblinker, Räder nach rechts, Warnweste, Aussteigen auf der Beifahrerseite, hinter die Leitplanke, Warndreieck mindestens 150 Meter zurück, Hilfe rufen. In Deutschland bleibt das Warndreieck Pflicht.',
    duration: 'PT2M34S',
    uploadDate: '2026-12-13',
    poster: '/videos/youtube-panne-autobahn.jpg',
  },
  vergleich: {
    id: 'Z5rYwan3kEg',
    title: 'QuickAlert BASE oder PRO? Die beiden Warnleuchten im Vergleich',
    description:
      'Was beide Warnleuchten gemeinsam haben, was die BASE mit ihrer Taschenlampe kann und warum die PRO die vernetzte V16 für Spanien ist. In Deutschland bleibt das Warndreieck Pflicht.',
    duration: 'PT2M30S',
    uploadDate: '2026-12-13',
    poster: '/videos/youtube-base-oder-pro.jpg',
  },
} as const satisfies Record<string, YouTubeVideo>

export const youtubeWatchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`

export function youtubeJsonLd(video: YouTubeVideo) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: video.title,
    description: video.description,
    thumbnailUrl: [`${SITE_URL}${video.poster}`],
    uploadDate: video.uploadDate,
    duration: video.duration,
    embedUrl: `https://www.youtube.com/embed/${video.id}`,
    url: youtubeWatchUrl(video.id),
    inLanguage: 'de-DE',
    publisher: { '@id': `${SITE_URL}/#organization` },
  }
}
