
import Reveal from './Reveal'
import Icon from './Icon'
import { ABOUT, MVV } from '../data/content'
import { Activity, Cpu, Database, Globe2, ShieldCheck, Workflow } from 'lucide-react'

function AboutVisual() {
  return (
    <div className="about-visual">
      <div className="about-visual-glow" />
      <div className="about-visual-grid" />
      <div className="about-float about-float-top">
        <Cpu size={17} />
        <span>INTELLIGENT SYSTEMS</span>
      </div>
      <div className="about-float about-float-bottom">
        <Activity size={17} />
        <span>CONNECTED TECHNOLOGY</span>
      </div>
      <div className="about-platform">
        <div className="about-platform-top">
          <div className="about-platform-brand">
            <span className="about-brand-mark">P</span>
            <span>PUGARCH <small>TECHNOLOGY</small></span>
          </div>
          <span className="about-platform-status"><i /> SYSTEM ONLINE</span>
        </div>
        <div className="about-platform-body">
          <div className="about-platform-side">
            <span className="active"><Globe2 /></span>
            <span><Database /></span>
            <span><Workflow /></span>
            <span><ShieldCheck /></span>
          </div>
          <div className="about-platform-main">
            <small>ENGINEERING THE FUTURE</small>
            <h3>Ideas into<br /><span>Intelligence.</span></h3>
            <p>Building connected digital experiences.</p>
            <div className="about-platform-stats">
              <div><Activity /><b>01</b><small>INNOVATION</small></div>
              <div><Database /><b>02</b><small>ENGINEERING</small></div>
              <div><ShieldCheck /><b>03</b><small>SECURITY</small></div>
            </div>
          </div>
        </div>
      </div>
      <div className="about-orbit-tile tile-one"><Cpu /></div>
      <div className="about-orbit-tile tile-two"><Database /></div>
      <div className="about-orbit-tile tile-three"><ShieldCheck /></div>
      <div className="about-visual-caption">TECHNOLOGY · INNOVATION · IMPACT</div>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="sec">
      <div className="about-grid">
        <Reveal dir="left">
          <p className="eyebrow">About us</p>
          <h2>{ABOUT.title}</h2>
          {ABOUT.paras.map(p => <p key={p} className="body">{p}</p>)}
        </Reveal>
        <Reveal dir="right">
          <AboutVisual />
        </Reveal>
      </div>
      <div className="mvv">
        {MVV.map((m, i) => (
          <Reveal key={m.key} delay={i * 120} className="card mvv-card">
            <div className="ico"><Icon name={m.icon} size={26} /></div>
            <h3>{m.key}</h3>
            <p>{m.text}</p>
            <img src={m.img} alt="" loading="lazy" onError={e => (e.currentTarget.style.display = 'none')} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
