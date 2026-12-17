import { useState } from 'react'
import { Mail, Phone, Clock, MapPin, Linkedin, Facebook, Instagram, Send } from 'lucide-react'
import Reveal from './Reveal'
import Logo from './Logo'
import { DIRECTORS, OFFICES, SOCIAL, LINKS, NAV } from '../data/content'
export default function Contact() {
  const [note, setNote] = useState('')
  const submit = e => {
    e.preventDefault()
    const f = e.target
    const body = `${f.msg.value}\n\n${f.name.value}\n${f.email.value}`
    window.location.href = `mailto:info@pugarch.in?subject=${encodeURIComponent('Project enquiry')}&body=${encodeURIComponent(body)}`
    setNote('If your mail app did not open, write to info@pugarch.in.')
  }
  return (
    <>
      <section id="company" className="sec">
        <Reveal className="head"><p className="eyebrow">The company</p><h2>Technology for a safer community.</h2></Reveal>
        <div className="dirs">{DIRECTORS.map(([n, r], i) => <Reveal key={n} delay={i * 100} className="card dir"><b>{n}</b><small>Director</small><p>{r}</p></Reveal>)}</div>
        <Reveal className="hiring"><span>Hiring</span>{['Full-stack','Mobile','GIS backend','UI and UX','Internships'].map(x => <i key={x}>{x}</i>)}
          <a className="btn sm" href="https://www.pugarch.in/join-us" target="_blank" rel="noopener noreferrer">Join Our Team!</a></Reveal>
      </section>
      <section id="contact" className="sec">
        <div className="contact-grid">
          <Reveal dir="left">
            <p className="eyebrow">Start something</p><h2>Tell us what you need built.</h2>
            <ul className="info">
              <li><Mail size={18} /><a href="mailto:info@pugarch.in">info@pugarch.in</a></li>
              <li><Phone size={18} /><a href="tel:+918180006916">+91 8180006916</a></li>
              <li><Clock size={18} />Monday to Saturday, 10:00 AM to 6:00 PM IST</li>
            </ul>
            <div className="social">
              <a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={20} /></a>
              <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook size={20} /></a>
              <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={20} /></a>
            </div>
          </Reveal>
          <Reveal dir="right">
            <form className="form" onSubmit={submit}>
              <input name="name" placeholder="Name" autoComplete="name" required aria-label="Name" />
              <input name="email" type="email" placeholder="Email" autoComplete="email" required aria-label="Email" />
              <textarea name="msg" placeholder="What are you building?" required aria-label="Project" />
              <button className="btn" type="submit">Send request <Send size={15} /></button>
              <p className="note">{note}</p>
            </form>
          </Reveal>
        </div>
      </section>
      <footer className="foot">
        <div className="foot-top">
          <div><Logo height={38} /><p className="tag">PugArch - Shaping Tomorrow’s Tech Landscape</p></div>
          <div><h4>Quick links</h4>{NAV.map(([n, h]) => <a key={h} href={h}>{n}</a>)}</div>
          <div><h4>Legal and compliance</h4>{LINKS.map(([n, h]) => <a key={h} href={h} target="_blank" rel="noopener noreferrer">{n}</a>)}</div>
        </div>
        <div className="offices">{OFFICES.map(([t, a]) => <div key={t}><MapPin size={16} /><small>{t}</small>{a}</div>)}</div>
        <p className="disc-note">PugArch Technology Pvt. Ltd. is a private IT solutions and software service provider. It is not a government authority, department or public-sector body, and it does not issue official government decisions, licenses or certificates.</p>
        <div className="legal"><span>&copy; 2026 PugArch Technology Pvt. Ltd. &middot; CIN U62013MH2023PTC416118</span><a href="#home">Back to top</a></div>
      </footer>
    </>
  )
}
