/**
 * Offizielle QuickAlert-Kanaele. Zentral gepflegt, damit Website, Footer und
 * strukturierte Daten (Organization.sameAs) immer dieselben Adressen nutzen.
 *
 * Amazon ist bewusst kein Eintrag hier: Kauf-Links laufen ueber lib/amazon.ts
 * (Amazon-Attribution-Links je Kanal).
 */

export const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/quickalert_germany/',
  youtube: 'https://www.youtube.com/@quickalert_germany',
} as const

export const SOCIAL_PROFILES: string[] = [SOCIAL_LINKS.instagram, SOCIAL_LINKS.youtube]
