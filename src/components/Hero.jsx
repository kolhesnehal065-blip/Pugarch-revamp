
import { ArrowDown, ArrowRight } from 'lucide-react'
import Logo from './Logo'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-in hero-content">
        <Logo height={100} className="hero-logo" />
        <p className="eyebrow">Innovation Redefined</p>
        <h1>
          Turning ideas into
          <span>intelligent solutions.</span>
        </h1>
        <p className="lede">
          Advanced engineering for Education, Government and Industry.
          Nagpur, Mumbai, Thane.
        </p>
        <div className="actions">
          <a className="btn" href="#services">
            Explore our services <ArrowRight size={16} />
          </a>
          <a className="btn ghost" href="#contact">Talk to us</a>
        </div>
        <div className="facts">
          <span>Incorporated 2023</span>
          <span>3 ISO certifications</span>
          <span>3 offices</span>
          <span>5 products</span>
        </div>
      </div>
      <a href="#about" className="cue" aria-label="Scroll">
        <ArrowDown size={18} />
      </a>
    </section>
  )
}
