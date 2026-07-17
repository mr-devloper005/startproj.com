import type { CSSProperties } from 'react'

// Origin Studio-derived: black editorial field, chalky panels, sharp 8px corners.
export const editableRootStyle = {
  '--slot4-page-bg': '#050505', '--slot4-page-text': '#f5f5f0', '--slot4-panel-bg': '#1c1c1c',
  '--slot4-surface-bg': '#101010', '--slot4-muted-text': '#aaaaaa', '--slot4-soft-muted-text': '#777777',
  '--slot4-accent': '#f9452d', '--slot4-accent-fill': '#f9452d', '--slot4-accent-soft': '#351510',
  '--slot4-on-accent': '#050505', '--slot4-dark-bg': '#050505', '--slot4-dark-text': '#f5f5f0',
  '--slot4-media-bg': '#171717', '--slot4-cream': '#f5f5f0', '--slot4-warm': '#101010', '--slot4-lavender': '#1c1c1c', '--slot4-gray': '#151515',
  '--slot4-body-gradient': 'none', '--editable-page-bg': '#050505', '--editable-page-text': '#f5f5f0',
  '--editable-container': '82.3vw', '--editable-border': 'rgba(245,245,240,0.16)', '--editable-nav-bg': '#050505',
  '--editable-nav-text': '#f5f5f0', '--editable-nav-active': '#f9452d', '--editable-nav-active-text': '#050505',
  '--editable-cta-bg': '#f9452d', '--editable-cta-text': '#050505', '--editable-search-bg': '#101010',
  '--editable-footer-bg': '#050505', '--editable-footer-text': '#f5f5f0',
} as CSSProperties

export const editablePalette = {
  pageBg: 'bg-[var(--slot4-page-bg)]', pageText: 'text-[var(--slot4-page-text)]', panelBg: 'bg-[var(--slot4-panel-bg)]', panelText: 'text-[var(--slot4-page-text)]', surfaceBg: 'bg-[var(--slot4-surface-bg)]', surfaceText: 'text-[var(--slot4-page-text)]', mutedText: 'text-[var(--slot4-muted-text)]', softMutedText: 'text-[var(--slot4-soft-muted-text)]', accentText: 'text-[var(--slot4-accent)]', accentBg: 'bg-[var(--slot4-accent-fill)]', accentSoftBg: 'bg-[var(--slot4-accent-soft)]', accentSoftText: 'text-[var(--slot4-accent-soft)]', onAccentText: 'text-[var(--slot4-on-accent)]', darkBg: 'bg-[var(--slot4-dark-bg)]', darkText: 'text-[var(--slot4-dark-text)]', mediaBg: 'bg-[var(--slot4-media-bg)]', creamBg: 'bg-[var(--slot4-cream)]', warmBg: 'bg-[var(--slot4-warm)]', lavenderBg: 'bg-[var(--slot4-lavender)]', grayBg: 'bg-[var(--slot4-gray)]', border: 'border-[var(--editable-border)]', darkBorder: 'border-white/10', shadow: '', shadowStrong: '', overlay: 'bg-[linear-gradient(180deg,transparent,rgba(5,5,5,.82))]',
} as const

export const editableDesignContract = {
  shell: { page: `min-h-screen ${editablePalette.pageBg} ${editablePalette.pageText}`, section: 'mx-auto w-full max-w-[var(--editable-container)] px-4 sm:px-6', sectionY: 'py-24 sm:py-32 lg:py-40' },
  layout: { safeGrid: 'grid gap-px bg-[var(--editable-border)] md:grid-cols-2 xl:grid-cols-3', featureGrid: 'grid gap-12 lg:grid-cols-[1.05fr_.95fr] lg:items-end', rail: 'flex snap-x gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden', minRailCard: 'w-[220px] shrink-0 snap-start sm:w-[280px]' },
  type: { eyebrow: 'text-[.68rem] font-medium uppercase tracking-[.22em] text-[var(--slot4-accent)]', heroTitle: 'editable-display text-5xl font-light leading-[.98] tracking-[-.05em] sm:text-7xl lg:text-[clamp(4.5rem,8vw,9rem)]', sectionTitle: 'editable-display text-4xl font-light leading-[1.02] tracking-[-.05em] sm:text-6xl lg:text-[clamp(3.8rem,5.1vw,6.2rem)]', body: 'text-base font-light leading-[1.6] text-[var(--slot4-muted-text)]', emphasis: 'font-medium italic text-[var(--slot4-page-text)]' },
  button: { primary: 'inline-flex items-center justify-center gap-2 rounded-[8px] bg-[var(--slot4-accent-fill)] px-5 py-3 text-[.7rem] font-medium uppercase tracking-[.16em] text-[var(--slot4-on-accent)] transition duration-500 hover:bg-[#ff705d]', secondary: 'inline-flex items-center justify-center gap-2 rounded-[8px] border border-[var(--editable-border)] px-5 py-3 text-[.7rem] font-medium uppercase tracking-[.16em] transition duration-500 hover:border-[var(--slot4-page-text)]', accent: 'inline-flex items-center justify-center gap-2 rounded-[8px] bg-[var(--slot4-accent-fill)] px-5 py-3 text-[.7rem] font-medium uppercase tracking-[.16em] text-[var(--slot4-on-accent)]', ghost: 'inline-flex items-center gap-2 text-[.7rem] uppercase tracking-[.16em] text-[var(--slot4-muted-text)] transition hover:text-[var(--slot4-page-text)]' },
  badge: { pill: 'rounded-[8px] border border-[var(--editable-border)] px-2.5 py-1 text-[.62rem] uppercase tracking-[.14em]', accentPill: 'rounded-[8px] bg-[var(--slot4-accent)] px-2.5 py-1 text-[.62rem] uppercase tracking-[.14em] text-black' },
  surface: { card: 'rounded-[8px] border border-[var(--editable-border)] bg-[var(--slot4-surface-bg)]', soft: 'rounded-[8px] border border-white/10 bg-white/[.03]', dark: 'rounded-[8px] bg-[var(--slot4-dark-bg)] text-[var(--slot4-dark-text)]' },
  media: { frame: 'relative overflow-hidden rounded-[8px] bg-[var(--slot4-media-bg)]', frameFull: 'relative overflow-hidden bg-[var(--slot4-media-bg)]', ratio: 'aspect-[4/5]' },
  motion: { lift: 'transition duration-500 hover:border-white/50', fade: 'transition duration-500 hover:opacity-70', zoom: 'transition duration-700 group-hover:scale-[1.035]' },
} as const
