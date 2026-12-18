
import Reveal from './Reveal'
import Icon from './Icon'
import { INDUSTRIES } from '../data/content'

export default function Industries() {
  return (
    <section id="industries" className="sec industries-section">
      <Reveal className="head" dir="up">
        <p className="eyebrow">Industries we serve</p>
        <h2>Built for Education, Government and Industry.</h2>
        <p className="body">
          Our solutions span across diverse industries, empowering businesses
          to operate smarter, faster, and more efficiently.
        </p>
      </Reveal>

      <div className="inds industries-grid">
        {INDUSTRIES.map((x, i) => (
          <Reveal
            key={x.name}
            delay={i * 90}
            className="industry-reveal"
            dir="up"
          >
            <article className="card ind industry-card">
              <div className="industry-icon">
                <Icon name={x.icon} size={28} />
              </div>

              <span className="industry-number">
                {String(i + 1).padStart(2, '0')}
              </span>

              <h3>{x.name}</h3>
              <p>{x.text}</p>

              <div className="industry-line" />
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
