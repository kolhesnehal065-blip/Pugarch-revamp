import Reveal from './Reveal'
import Icon from './Icon'
import { CLIENTS } from '../data/content'
export default function Clients() {
  return (
    <section id="clients" className="sec">
      <Reveal className="head"><p className="eyebrow">Our clients</p><h2>Trusted by teams across the field.</h2></Reveal>
      <div className="clients">
        {CLIENTS.map((c, i) => (
          <Reveal key={c.name} delay={i * 80}>
            <a className="client" href={c.url} target="_blank" rel="noopener noreferrer" aria-label={`${c.name} website`}>
              <Icon name={c.icon} size={34} /><b>{c.name}</b><span>{c.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
