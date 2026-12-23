export interface Supporter {
  /** shown as written */
  name: string
  /** optional link (stream, channel, affiliate link), opens in a new tab */
  link?: string
}

/**
 * Shown in the "Special thanks" section at the bottom of the page, in this order.
 * The section stays hidden while the list is empty.
 *
 * Examples:
 *   { name: 'SomeStreamer', link: 'https://www.twitch.tv/somestreamer' },
 *   { name: 'AnotherSupporter' },
 */
export const supporters: Supporter[] = [
  { name: 'KrisP a.k.a PatientZero' },
  { name: 'RoboBob' },
  { name: 'RushRacer', link: 'https://www.youtube.com/@RushRacer' },
  { name: 'elnossa' },
  { name: 'zed2' },
  { name: 'The Rev' },
  { name: 'ToastyBanK3nobi', link: 'https://www.twitch.tv/toastybank3nobi' },
  { name: 'SpandauerTV' },
  { name: 'Hlstvan' },
  { name: 'CAPiTA' },
  { name: 'Martin-OldLameBastard' },
  { name: 'Bruno Burczyk', link: 'https://b3simracing.com/' },
  { name: 'Norblin' },
  { name: 'Jörg Westerhaus' },
  { name: 'Peter Peter' },
  { name: 'pixelcowboy' },
  { name: 'Lingnova - Dennis', link: 'https://www.twitch.tv/tpdx_simracing' },
  { name: 'Enzo Philippau' },
  { name: 'danielb' },
  { name: 'jack-o' },
  { name: 'Hans Schwarz' },
  { name: 'OSW-Sim-Sports', link: 'https://www.youtube.com/@OSW-Sim-Sports' },
  { name: 'Yafar Abdala' },
  { name: 'NotTheDude' },
  { name: 'Sherif Hosny' },
  { name: 'Rennweckle' },
]

const platforms: Record<string, string> = {
  'twitch.tv': 'Twitch',
  'youtube.com': 'YouTube',
  'youtu.be': 'YouTube',
  'kick.com': 'Kick',
  'twitter.com': 'X',
  'x.com': 'X',
  'instagram.com': 'Instagram',
  'tiktok.com': 'TikTok',
}

/** "Twitch", "YouTube", … for known sites, otherwise the bare host name */
export function platformOf(link: string): string {
  try {
    const host = new URL(link).hostname.replace(/^www\./, '')
    const known = Object.keys(platforms).find(d => host === d || host.endsWith('.' + d))
    return known ? platforms[known]! : host
  } catch {
    return ''
  }
}
