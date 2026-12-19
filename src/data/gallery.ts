export interface GalleryImage {
  /** path relative to /public, e.g. '/images/previews/standings.webp' */
  file: string
  alt: string
}

export const galleryImages: GalleryImage[] = [
  { file: '/images/previews/nuerb-m4-border.png', alt: 'Ranked Race Nuerburgring M4' },
  { file: '/images/previews/nuerb-ranked.png', alt: 'Ranked Race Nuerburgring M4' },
  { file: '/images/previews/brands-dpi.png', alt: 'Brands Hatch Mazda DPi' },
  { file: '/images/previews/lb-mode.png', alt: 'Leaderboard Mode' },
  { file: '/images/previews/portimao_offtrack_dtpen.webp', alt: 'Portimao Silhouette' },
  { file: '/images/previews/ranked-m4-nuerb.png', alt: 'Ranked Race Nuerburgring M4' },
  { file: '/images/previews/sepang_open_tyreanalysis_spinlock.webp', alt: 'Sepang FRJ' },
  { file: '/images/previews/background_opacity_cockpit_closed.webp', alt: 'RR Raceway P1' },
  { file: '/images/previews/all_widgets_cockpit_open.webp', alt: 'All widgets' },
  { file: '/images/previews/grouped_mozilla_portimao.webp', alt: 'Mozilla font' },
  { file: '/images/previews/sepang_hillclimb_veh_dyn.webp', alt: 'Mozilla font' },
]
