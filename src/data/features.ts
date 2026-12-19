export interface PerfShot {
  id: string
  label: string
  fps: number
  /** full-size screenshot, loaded only in the enlarged view */
  file: string
  /** small copy for the inline preview */
  preview: string
}

/** Same spot, same scene, frame rate read by an external counter (top left of each shot). */
export const perfShots: PerfShot[] = [
  { id: 'none', label: 'No HUD', fps: 278, file: '/images/features/perf_no_hud.png', preview: '/images/features/perf_no_hud.webp' },
  { id: 'ingame', label: 'In-game HUD', fps: 246, file: '/images/features/perf_ingame_hud.png', preview: '/images/features/perf_ingame_hud.webp' },
  { id: 'rro', label: 'RRO, all widgets', fps: 276, file: '/images/features/perf_rro_hud.png', preview: '/images/features/perf_rro_hud.webp' },
]

export const compatibility: string[] = [
  'ultrawide, triple screen, fullscreen',
  'runs at your game fps',
  'DX9 and DXVK',
  'Linux via Proton',
  'per-widget metric / imperial',
  'unlimited custom layouts',
  'variable fonts',
]

export interface Feature {
  id: string
  title: string
  /** rendered as HTML, so inline markup like <kbd class="kbd">Ctrl+Shift+G</kbd> works */
  text: string
  /** widgets the card links to; their videos/previews are shown unless `media` is set */
  widgetIds?: string[]
  /** paths relative to /public, override the widgets' media */
  media?: string[]
  pro?: boolean
  isNew?: boolean
}

export const features: Feature[] = [
  {
    id: 'records',
    title: 'All-time personal bests',
    text: 'Your all-time best lap and sector times for every car and track, kept across sessions and fed into delta and fuel widgets.',
    widgetIds: ['best-lap', 'sectors'],
  },
  {
    id: 'rating',
    title: 'Ranked rating prediction',
    text: 'Live rating gain or loss for your current position, plus the break-even position, in the Relative and the Position Bar.',
    widgetIds: ['relative', 'position-bar'],
    media: ['/images/features/rating-pred.png'],
    pro: false, // the Position Bar is Pro, the prediction itself isn't
    isNew: true,
  },
  {
    id: 'pressure',
    title: 'Tyre pressure recommendation',
    text: 'Once temperatures settle, Tyre Analysis tells you how many kPa to add or remove per tyre for an even tread.',
    widgetIds: ['tyre-analysis'],
    media: ['/images/features/pressure-advice.gif'],
    pro: true,
  },
  {
    id: 'schedule',
    title: 'Ranked race schedule',
    text: 'Upcoming ranked sprint, feature and weekly races with signups and notifications, without leaving the car.',
    widgetIds: ['schedule'],
  },
  {
    id: 'multipage',
    title: 'Multi-page Widget',
    text: 'Bundle widgets into one flipable element. <br>Flip with <kbd class="kbd">Ctrl+Shift+G</kbd>',
    widgetIds: ['analysis-group'],
  },
  {
    id: 'performance',
    title: 'Game performance monitor',
    text: "The game's fps, frame time, 1% / 0.1% lows, stutters and the overlay's own cost per frame. One less extra tool running.",
    widgetIds: ['fps'],
    media: ['/images/features/fps_stacked.png'],
  },
  {
    id: 'spin-lock',
    title: 'Wheel spin, lock & slip angle',
    text: 'Accurate per-wheel spin and lock indicators plus a sideslip bar, read straight from the physics.',
    widgetIds: ['tyre-state'],
    pro: true,
  },
  {
    id: 'twitch',
    title: 'Twitch chat',
    text: 'Your stream chat inside the game, read-only and without a login. One less overlay for streamers.',
    widgetIds: ['twitch'],
    isNew: true,
  },
  {
    id: 'layout-editing',
    title: 'Layout Editing',
    text: 'On-screen settings menu for easy in-game editing of your unlimited custom layouts, including widget snap, alignment helpers, arrow key fine adjustment and more.',
    widgetIds: ['settings-menu'],
    media: ['/images/features/widget-snap.gif'],
  },
]

/** Widgets listed as chips in the "and more" card */
export const moreWidgetIds: string[] = [
  'fuel-calc',
  'suspension',
  'pedal-graph',
  'vehicle-dynamics',
  'standings',
  'track-map',
  'analysis-group',
  'radar',
]
