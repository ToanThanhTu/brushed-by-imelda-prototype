import { studio } from '../../../shared/content'
import { brand, credentials, kitPromises, tones, values } from '../content'
import { Arch, CtaBand, PageHero, SectionHead } from '../parts'
import s from '../SoftLuxe.module.css'

export default function About() {
  return (
    <main>
      <PageHero
        eyebrow="About the artist"
        title={<>The hands behind the <em>brush</em></>}
        lead="Skin-first makeup for weddings, events and the camera, created with care and a calm, unhurried pace."
      />

      <section className={s.section}>
        <div className={`${s.wrap} ${s.split}`}>
          <div className={s.splitMedia}>
            <Arch tone={tones.linen} caption={`Portrait: ${brand.artist}`} className={s.portrait} />
          </div>
          <div className={s.splitText}>
            <p className={s.eyebrow}>My story</p>
            <h2 className={s.h2}>
              I'm {brand.artist}, and I believe makeup should feel like a <em>quiet confidence</em>.
            </h2>
            <p className={s.body}>
              I fell in love with makeup [how you began: watching my mother get ready, backstage at a show, after a course].
              Over {studio.yearsExperience} years I have worked on [weddings, fashion shoots, campaigns], learning how light,
              skin and emotion all change a look.
            </p>
            <p className={s.body}>
              Brushed by {brand.artist} is the business I always wanted to run: a small, personal service where every client
              gets my full attention, whether it is a bride at sunrise or a model under studio lights.
            </p>
            <p className={s.body}>
              Away from the brush you'll find me [a personal detail: hunting for vintage compacts, at a gallery, with my dog].
            </p>
            <p className={s.signatureLeft}>{brand.artist}</p>
          </div>
        </div>
      </section>

      <section className={`${s.section} ${s.surface}`}>
        <div className={s.wrap}>
          <SectionHead eyebrow="Philosophy">
            What I <em>believe</em>
          </SectionHead>
          <div className={s.values}>
            {values.map((v) => (
              <div key={v.title} className={s.value}>
                <span className={s.numeral}>{v.numeral}</span>
                <h3 className={s.h3}>{v.title}</h3>
                <p className={s.small}>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={s.section}>
        <div className={`${s.wrap} ${s.split} ${s.splitReverse}`}>
          <div className={s.studioMedia}>
            <Arch tone={tones.champagne} caption="Photo: the studio vanity" shape="rect" className={s.studioWide} />
            <Arch tone={tones.rose} caption="Photo: the kit" shape="oval" className={s.studioSmall} />
          </div>
          <div className={s.splitText}>
            <p className={s.eyebrow}>Studio & on location</p>
            <h2 className={s.h2}>
              Wherever you <em>get ready</em>
            </h2>
            <p className={s.body}>
              Visit my private studio in {studio.neighbourhood}, with soft daylight and a proper vanity, or I come to you: your
              home, a hotel suite or the venue itself.
            </p>
            <ul className={s.checks}>
              {kitPromises.map((k) => (
                <li key={k}>{k}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className={`${s.section} ${s.ruleTop}`}>
        <div className={s.wrap}>
          <SectionHead eyebrow="Training">
            Credentials & <em>experience</em>
          </SectionHead>
          <ul className={s.credentials}>
            {credentials.map((c, i) => (
              <li key={i}>
                <span className={s.h3}>{c.title}</span>
                <span className={s.meta}>{c.detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </main>
  )
}
