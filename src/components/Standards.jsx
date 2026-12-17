import Reveal from './Reveal'
import { BadgeCheck } from 'lucide-react'
import { ISO } from '../data/content'
export default function Standards() {
  return (
    <section id="standards" className="sec">
      <Reveal className="head"><p className="eyebrow">Quality and security</p><h2>Built to be audited.</h2>
        <p className="lede">Delivery runs under three ISO standards, with VAPT hardening on the platforms we ship.</p></Reveal>
      <div className="isos">
        {ISO.map((s, i) => (
          <Reveal key={s.code} delay={i * 120} className="card iso">
            <div className="iso-badge"><BadgeCheck size={34} /><span>ISO</span></div>
            <img src={s.img} alt={`${s.code}:${s.year} certified`} loading="lazy" onError={e => (e.currentTarget.style.display = 'none')} />
            <h3>{s.code}:{s.year}</h3><small>{s.area}</small><p>{s.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
