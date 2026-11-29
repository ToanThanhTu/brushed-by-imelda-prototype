import type { ReactNode } from 'react'
import { studio } from '../../shared/content'
import { accentSwatches, brand, navItems, pageHref, type LuxePage } from './content'
import s from './SoftLuxe.module.css'

/** True when a tone is dark enough to need light caption text. */
function isDark(hex: string) {
  const n = parseInt(hex.replace('#', ''), 16)
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255]
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 140
}

type FrameProps = {
  tone: string
  caption?: string
  image?: string
  /** arch = vanity mirror, oval = compact mirror, rect = plain photo */
  shape?: 'arch' | 'oval' | 'rect'
  className?: string
}

/** Photo placeholder in the mirror shapes used across the site. Pass `image` to show a real photo. */
export function Arch({ tone, caption, image, shape = 'arch', className = '' }: FrameProps) {
  const shapeClass = shape === 'rect' ? s.rect : shape === 'oval' ? s.oval : ''
  return (
    <figure
      className={`${s.arch} ${shapeClass} ${className}`}
      style={{ background: tone, color: isDark(tone) ? '#F5EEE8' : '#2E2220' }}
    >
      {image && <img src={image} alt={caption ?? ''} className={s.archImg} />}
      {caption && !image && <figcaption className={s.archCap}>{caption}</figcaption>}
    </figure>
  )
}

/** A row of round "makeup pans". Decorative unless a label is given. */
export function Swatches({ colors, size = 14, label }: { colors: string[]; size?: number; label?: string }) {
  return (
    <span className={s.swatches} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {colors.map((c, i) => (
        <span key={i} className={s.swatch} style={{ background: c, width: size, height: size }} />
      ))}
    </span>
  )
}

export function Logo({ light = false, current = false }: { light?: boolean; current?: boolean }) {
  return (
    <a href={pageHref('home')} className={`${s.logo} ${light ? s.logoLight : ''}`} aria-current={current ? 'page' : undefined}>
      <span className={s.logoPrefix}>{brand.prefix}</span>
      <span className={s.logoName}>{brand.artist}</span>
    </a>
  )
}

export function ArrowLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className={s.arrowLink}>
      {children}
      <svg width="18" height="10" viewBox="0 0 18 10" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
        <path d="M0 5h16M12 1l4 4-4 4" />
      </svg>
    </a>
  )
}

export function SectionHead({ eyebrow, children, center = true }: { eyebrow: string; children: ReactNode; center?: boolean }) {
  return (
    <div className={`${s.sectionHead} ${center ? s.center : ''}`}>
      <p className={s.eyebrow}>{eyebrow}</p>
      <h2 className={s.h2}>{children}</h2>
    </div>
  )
}

export function PageHero({ eyebrow, title, lead }: { eyebrow: string; title: ReactNode; lead: string }) {
  return (
    <section className={s.pageHero}>
      <div className={s.wrap}>
        <p className={s.eyebrow}>{eyebrow}</p>
        <h1 className={s.h1}>{title}</h1>
        <p className={s.lead}>{lead}</p>
        <div className={s.ornament}>
          <span className={s.ornamentLine} />
          <Swatches colors={accentSwatches} size={10} />
          <span className={s.ornamentLine} />
        </div>
      </div>
    </section>
  )
}

export function CtaBand() {
  return (
    <section className={s.cta}>
      <div className={s.wrap}>
        <p className={s.eyebrowLight}>Weddings, events & editorial</p>
        <h2 className={s.ctaTitle}>
          Let's talk about your <em>date</em>
        </h2>
        <p className={s.ctaText}>Tell me about your day and I'll come back with availability, a quote and a few ideas.</p>
        <a href={pageHref('contact')} className={s.btnLight}>Enquire now</a>
      </div>
    </section>
  )
}

function Header({ current }: { current: LuxePage }) {
  const link = (id: LuxePage, label: string) => (
    <a href={pageHref(id)} aria-current={current === id ? 'page' : undefined}>
      {label}
    </a>
  )
  return (
    <>
      <p className={s.topline}>Now booking [2027] weddings &nbsp;/&nbsp; Studio & on location in {studio.city}</p>
      <header className={s.wrap}>
        <div className={s.header}>
          <nav aria-label="Main" className={s.navWrap}>
            <ul className={s.nav}>
              {navItems.map((item) => (
                <li key={item.id} className={item.id === 'contact' ? s.mobileOnly : undefined}>
                  {link(item.id, item.label)}
                </li>
              ))}
            </ul>
          </nav>
          <Logo current={current === 'home'} />
          <div className={s.headerRight}>
            <ul className={s.nav}>
              <li>{link('contact', 'Contact')}</li>
            </ul>
            <a href={pageHref('contact')} className={s.reserve}>Enquire</a>
          </div>
        </div>
      </header>
    </>
  )
}

function scrollToTop() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, left: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
}

function Footer() {
  return (
    <footer className={s.footer}>
      <div className={s.wrap}>
        <div className={s.footerGrid}>
          <div className={s.footerBrand}>
            <Logo light />
            <p className={s.footerTag}>
              Bridal, occasion and editorial makeup in {studio.city}. Skin-first artistry for every skin tone, in the studio or on location.
            </p>
            <a href={pageHref('contact')} className={s.btnLight}>Enquire</a>
          </div>
          <div>
            <p className={s.footerHead}>Explore</p>
            <ul className={s.footerList}>
              <li><a href={pageHref('home')}>Home</a></li>
              {navItems.map((item) => (
                <li key={item.id}><a href={pageHref(item.id)}>{item.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className={s.footerHead}>Where</p>
            <ul className={s.footerList}>
              <li>Studio in {studio.neighbourhood}, {studio.city}</li>
              <li>On location across [your region]</li>
              <li>Weddings 7 days a week</li>
            </ul>
          </div>
          <div>
            <p className={s.footerHead}>Follow</p>
            <ul className={s.footerList}>
              <li><a href={pageHref('contact')}>Instagram {studio.instagram}</a></li>
              <li><a href={pageHref('contact')}>{studio.email}</a></li>
            </ul>
          </div>
        </div>
        <div className={s.footerBottom}>
          <span>© 2026 {brand.name}</span>
          <span>{brand.descriptor} in {studio.city}</span>
          <button type="button" className={s.toTop} onClick={scrollToTop}>
            Scroll to top
            <span className={s.toTopIcon} aria-hidden="true">
              <svg width="12" height="14" viewBox="0 0 12 14" fill="none" stroke="currentColor" strokeWidth="1.2">
                <path d="M6 13V1M1 6l5-5 5 5" />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </footer>
  )
}

export function Layout({ current, children }: { current: LuxePage; children: ReactNode }) {
  return (
    <div className={s.page}>
      <Header current={current} />
      {children}
      <Footer />
    </div>
  )
}
