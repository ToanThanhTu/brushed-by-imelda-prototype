import { studio } from '../../../shared/content'
import { availability, bookingSteps, faqs, menu, pageHref, tones } from '../content'
import { Arch, PageHero, SectionHead } from '../parts'
import s from '../SoftLuxe.module.css'

const serviceOptions = menu.map((cat) => cat.title)

export default function Contact() {
  return (
    <main>
      <PageHero
        eyebrow="Enquiries"
        title={<>Let's talk about your <em>date</em></>}
        lead={`Share a few details and I'll reply personally within ${studio.replyTime} with availability and a quote.`}
      />

      <section className={s.sectionTight}>
        <div className={`${s.wrap} ${s.contactLayout}`}>
          {/* Visual only: connect to a form service later to receive enquiries */}
          <form className={s.form} onSubmit={(e) => e.preventDefault()}>
            <div className={s.field}>
              <label htmlFor="c-name">Full name</label>
              <input id="c-name" name="name" autoComplete="name" />
            </div>
            <div className={s.field}>
              <label htmlFor="c-email">Email</label>
              <input id="c-email" name="email" type="email" autoComplete="email" />
            </div>
            <div className={s.field}>
              <label htmlFor="c-phone">Phone</label>
              <input id="c-phone" name="phone" type="tel" autoComplete="tel" />
            </div>
            <div className={s.field}>
              <label htmlFor="c-service">Service</label>
              <select id="c-service" name="service" defaultValue={serviceOptions[0]}>
                {serviceOptions.map((name) => (
                  <option key={name}>{name}</option>
                ))}
              </select>
            </div>
            <div className={s.field}>
              <label htmlFor="c-date">Event date</label>
              <input id="c-date" name="date" type="date" />
            </div>
            <div className={s.field}>
              <label htmlFor="c-ready">Ready-by time</label>
              <input id="c-ready" name="readyBy" type="time" />
            </div>
            <div className={s.field}>
              <label htmlFor="c-location">Location</label>
              <select id="c-location" name="location" defaultValue="The studio">
                <option>The studio</option>
                <option>My home</option>
                <option>Hotel or venue</option>
                <option>Not sure yet</option>
              </select>
            </div>
            <div className={s.field}>
              <label htmlFor="c-people">People needing makeup</label>
              <input id="c-people" name="people" type="number" min={1} defaultValue={1} />
            </div>
            <div className={`${s.field} ${s.full}`}>
              <label htmlFor="c-msg">Tell me about the look</label>
              <textarea id="c-msg" name="message" rows={4} placeholder="Your outfit, skin type, inspiration links, venue address..." />
            </div>
            <div className={`${s.full} ${s.formFoot}`}>
              <p className={s.meta}>Weddings are confirmed with a signed agreement and retainer.</p>
              <button type="submit" className={s.btn}>Send enquiry</button>
            </div>
          </form>

          <aside className={s.infoCard} aria-label="Studio details">
            <Arch tone={tones.champagne} caption={`Map: ${studio.neighbourhood}`} shape="rect" className={s.map} />
            <div className={s.infoBlock}>
              <p className={s.infoHead}>Studio</p>
              <p className={s.infoText}>{studio.neighbourhood}, {studio.city}</p>
              <p className={s.meta}>Exact address shared once your booking is confirmed.</p>
            </div>
            <div className={s.infoBlock}>
              <p className={s.infoHead}>On location</p>
              <p className={s.infoText}>Across {studio.city} & [your region]</p>
              <p className={s.meta}>Further afield and destination weddings on request.</p>
            </div>
            <div className={s.infoBlock}>
              <p className={s.infoHead}>Availability</p>
              <dl className={s.hours}>
                {availability.map((h) => (
                  <div key={h.label}>
                    <dt>{h.label}</dt>
                    <dd>{h.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className={s.infoBlock}>
              <p className={s.infoHead}>Get in touch</p>
              <p className={s.infoText}><a href={pageHref('contact')}>{studio.email}</a></p>
              <p className={s.infoText}><a href={pageHref('contact')}>Instagram {studio.instagram}</a></p>
            </div>
          </aside>
        </div>
      </section>

      <section className={`${s.section} ${s.surface}`}>
        <div className={s.wrap}>
          <SectionHead eyebrow="How booking works">
            Three simple <em>steps</em>
          </SectionHead>
          <ol className={s.steps3}>
            {bookingSteps.map((step) => (
              <li key={step.title} className={s.step}>
                <span className={s.numeral}>{step.numeral}</span>
                <h3 className={s.h3}>{step.title}</h3>
                <p className={s.small}>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={s.section}>
        <div className={`${s.wrap} ${s.faqWrap}`}>
          <SectionHead eyebrow="Questions">
            Frequently <em>asked</em>
          </SectionHead>
          <div className={s.faq}>
            {faqs.map((f) => (
              <details key={f.q} className={s.faqItem}>
                <summary>{f.q}</summary>
                <p className={s.small}>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
