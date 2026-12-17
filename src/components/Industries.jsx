import Reveal from './Reveal'
import Icon from './Icon'
import { INDUSTRIES } from '../data/content'
export default function Industries() {
  return (
    <section id="industries" className="sec">
      <Reveal className="head"><p className="eyebrow">Industries we serve</p><h2>Built for Education, Government and Industry.</h2></Reveal>
      <div className="inds">
        {INDUSTRIES.map((x, i) => (
          <Reveal key={x.name} delay={i * 80} className="card ind">
            <Icon name={x.icon} size={30} /><h3>{x.name}</h3><p>{x.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
