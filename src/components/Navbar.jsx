import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'
import { NAV } from '../data/content'
export default function Navbar() {
  const [open, setOpen] = useState(false), [solid, setSolid] = useState(false)
  useEffect(() => { const f = () => setSolid(scrollY > 20); f(); addEventListener('scroll', f); return () => removeEventListener('scroll', f) }, [])
  return (
    <header className={`nav ${solid ? 'solid' : ''}`}>
      <a href="#home" aria-label="PugArch home"><Logo height={34} /></a>
      <nav className={open ? 'open' : ''}>
        {NAV.slice(1, -1).map(([n, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{n}</a>)}
        <a className="btn sm" href="#contact" onClick={() => setOpen(false)}>Contact us</a>
      </nav>
      <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
    </header>
  )
}
