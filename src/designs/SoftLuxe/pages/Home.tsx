import { studio } from '../../../shared/content'
import {
  brand,
  experienceSteps,
  kitPromises,
  pageHref,
  signatureServices,
  skinSwatches,
  testimonials,
  tones,
  works,
} from '../content'
import { Arch, ArrowLink, CtaBand, SectionHead, Swatches } from '../parts'
import s from '../SoftLuxe.module.css'

export default function Home() {
  return (
    <main>
      <section className={s.wrap}>
        <div className={s.heroSplit}>
          <div className={s.heroText}>
            <p className={s.eyebrow}>{brand.descriptor} / {studio.city}</p>
            <h1 className={s.display}>
              Beauty that still
              <br />
              looks like <em className={s.accentText}>you</em>.
            </h1>
            <p className={s.lead}>
              Bridal, occasion and editorial makeup, built around your skin, your features and your day. In my studio or
              wherever you are getting ready.
            </p>
            <div className={s.btnRowLeft}>
              <a href={pageHref('contact')} className={s.btn}>Enquire about your date</a>
              <a href={pageHref('services')} className={s.btnOutline}>Services & pricing</a>
            </div>
            <div className={s.heroSwatches}>
              <Swatches colors={skinSwatches.map((t) => t.tone)} size={18} label="Foundation shades from porcelain to ebony" />
              <span className={s.meta}>Artistry for every skin tone</span>
            </div>
          </div>
          <div className={s.heroMedia}>
            <Arch tone={tones.sand} caption="Photo: bridal portrait" className={s.heroMirror} />
            <Arch tone={tones.berry} caption="Photo: lip detail" shape="oval" className={s.heroCompact} />
          </div>
        </div>
      </section>

      <section className={`${s.section} ${s.surface}`}>
        <div className={`${s.wrap} ${s.statementWrap}`}>
          <p className={s.statement}>
            The best makeup is felt more than it is seen: skin that glows, features that sing, and a face you still
            recognise in the <em>mirror</em>.
          </p>
          <p className={s.signature}>{brand.artist}, makeup artist</p>
        </div>
      </section>

      <section className={s.section}>
        <div className={s.wrap}>
          <SectionHead eyebrow="Services">
            Made for your <em>moment</em>
          </SectionHead>
          <div className={s.treatments}>
            {signatureServices.map((t) => (
              <article key={t.name} className={s.treatment}>
                <Arch tone={t.tone} caption={t.caption} className={s.treatmentImg} />
                <div className={s.treatmentText}>
                  <h3 className={s.h3}>{t.name}</h3>
                  <p className={s.small}>{t.text}</p>
                  <p className={s.price}>{t.price}</p>
                </div>
              </article>
            ))}
          </div>
          <div className={s.centerRow}>
            <ArrowLink href={pageHref('services')}>All services & pricing</ArrowLink>
          </div>
        </div>
      </section>

      <section className={`${s.section} ${s.ruleTop}`}>
        <div className={s.wrap}>
          <SectionHead eyebrow="The experience">
            In the chair, <em>step by step</em>
          </SectionHead>
          <ol className={s.steps}>
            {experienceSteps.map((step) => (
              <li key={step.title} className={s.step}>
                <span className={s.numeral}>{step.numeral}</span>
                <h3 className={s.h3}>{step.title}</h3>
                <p className={s.small}>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${s.section} ${s.surface}`}>
        <div className={`${s.wrap} ${s.skin}`}>
          <div className={s.skinText}>
            <p className={s.eyebrow}>Every skin, every tone</p>
            <h2 className={s.h2}>
              A kit built for <em>everyone</em>
            </h2>
            <p className={s.body}>
              Foundations, concealers and powders across the full range of shades and undertones, chosen to match your skin
              rather than the other way round.
            </p>
            <ul className={s.checks}>
              {kitPromises.map((k) => (
                <li key={k}>{k}</li>
              ))}
            </ul>
          </div>
          <ul className={s.shadeGrid} aria-label="Foundation shade range">
            {skinSwatches.map((sw) => (
              <li key={sw.label} className={s.shade}>
                <span className={s.shadePan} style={{ background: sw.tone }} aria-hidden="true" />
                <span className={s.shadeLabel}>{sw.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={s.section}>
        <div className={`${s.wrap} ${s.split}`}>
          <div className={s.splitMedia}>
            <Arch tone={tones.blush} caption={`Portrait: ${brand.artist}`} shape="oval" className={s.portraitOval} />
          </div>
          <div className={s.splitText}>
            <p className={s.eyebrow}>Meet the artist</p>
            <h2 className={s.h2}>
              Hello, I'm {brand.artist}. I make people feel like the <em>best version</em> of themselves.
            </h2>
            <p className={s.body}>
              For {studio.yearsExperience} years I have worked with brides, brands and everyone in between. Whatever the
              occasion, my approach is the same: listen first, prep the skin, then build a look that is entirely yours.
            </p>
            <ArrowLink href={pageHref('about')}>Read my story</ArrowLink>
          </div>
        </div>
      </section>

      <section className={`${s.section} ${s.ruleTop}`}>
        <div className={s.wrap}>
          <SectionHead eyebrow="Portfolio">
            Recent <em>faces</em>
          </SectionHead>
          <div className={s.featured}>
            {works.slice(0, 4).map((w) => (
              <figure key={w.id} className={s.work}>
                <Arch tone={w.tone} image={w.image} className={s.workImg} />
                <figcaption className={s.workTitle}>{w.title}</figcaption>
              </figure>
            ))}
          </div>
          <div className={s.centerRow}>
            <ArrowLink href={pageHref('gallery')}>View the portfolio</ArrowLink>
          </div>
        </div>
      </section>

      <section className={`${s.section} ${s.surface}`}>
        <div className={s.wrap}>
          <SectionHead eyebrow="Kind words">
            From brides & <em>clients</em>
          </SectionHead>
          <div className={s.quotes}>
            {testimonials.map((t, i) => (
              <blockquote key={i} className={s.quote}>
                <span className={s.quoteMark} aria-hidden="true">“</span>
                <p>{t.quote}</p>
                <footer>{t.name}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </main>
  )
}
