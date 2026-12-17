
import { Check, ArrowUpRight, Menu, Search, Bell, LayoutDashboard, Users, BriefcaseBusiness, Code2, Smartphone, Globe, BarChart3, Settings, ShoppingBag, Heart, MessageCircle, Star } from 'lucide-react'
import Reveal from './Reveal'
import Icon from './Icon'
import { SERVICES } from '../data/content'

function WebsiteDemo() {
  return (
    <div className="demo-window website-demo">
      <div className="demo-browser">
        <div className="browser-dots"><i /><i /><i /></div>
        <div className="browser-address"><Search size={10} /> www.yourbrand.com</div>
        <Menu size={15} />
      </div>
      <div className="website-page">
        <div className="website-nav"><span className="website-logo">NOVA.</span><span>Home</span><span>About</span><span>Services</span><span>Contact</span><b>Let's Talk <ArrowUpRight size={10} /></b></div>
        <div className="website-hero">
          <div className="website-copy"><small>CREATIVE DIGITAL STUDIO</small><h4>Build something<br /><em>remarkable.</em></h4><p>Digital experiences designed to move your business forward.</p><span className="website-cta">Explore more <ArrowUpRight size={11} /></span></div>
          <div className="website-art"><div className="website-art-card"><div className="art-top"><i /><i /><i /></div><div className="art-image"><div /><div /><div /></div><div className="art-lines"><i /><i /><i /></div></div><div className="website-orb" /></div>
        </div>
        <div className="website-bottom"><span>DESIGN</span><span>DEVELOPMENT</span><span>EXPERIENCE</span><span>01 — 04</span></div>
      </div>
    </div>
  )
}

function MobileDemo() {
  return (
    <div className="mobile-demo-stage">
      <div className="mobile-float-label mobile-label-one"><ShoppingBag size={13} /> Easy shopping</div>
      <div className="mobile-phone">
        <div className="phone-notch" />
        <div className="phone-status"><span>9:41</span><span>● ● ▰</span></div>
        <div className="phone-header"><b>mood.</b><span><Search size={14} /><Heart size={14} /></span></div>
        <div className="phone-welcome"><small>GOOD MORNING</small><h4>Find your<br />everyday style.</h4></div>
        <div className="phone-product"><div className="phone-product-art"><div className="product-bag" /></div><span>NEW COLLECTION</span><b>Minimal essentials</b><small>Explore collection ↗</small></div>
        <div className="phone-categories"><span>Discover</span><span>Popular</span><span>New in</span></div>
        <div className="phone-tabbar"><Globe size={13} /><Search size={13} /><Heart size={13} /><Users size={13} /></div>
      </div>
      <div className="mobile-float-label mobile-label-two"><Bell size={13} /> Push notifications</div>
      <div className="mobile-float-label mobile-label-three"><Smartphone size={13} /> iOS + Android</div>
    </div>
  )
}

function DashboardDemo() {
  return (
    <div className="demo-window dashboard-demo">
      <div className="dashboard-sidebar"><div className="dash-brand"><span /> workspace</div><div className="dash-menu active"><LayoutDashboard size={13} /> Overview</div><div className="dash-menu"><BarChart3 size={13} /> Analytics</div><div className="dash-menu"><Users size={13} /> Customers</div><div className="dash-menu"><BriefcaseBusiness size={13} /> Projects</div><div className="dash-menu"><Settings size={13} /> Settings</div><div className="dash-profile"><div>JD</div><span>Jane Doe<small>Administrator</small></span></div></div>
      <div className="dashboard-main"><div className="dashboard-top"><div><small>MONDAY, DECEMBER 18</small><h4>Overview</h4></div><span className="dash-avatar">JD</span></div>
        <div className="dashboard-stats"><div><small>Total Revenue</small><b>₹8,42,500</b><em>↗ 12.8%</em></div><div><small>Active Users</small><b>2,450</b><em>↗ 8.2%</em></div><div><small>Conversions</small><b>18.6%</b><em>↗ 4.3%</em></div></div>
        <div className="dashboard-chart"><div className="chart-heading"><b>Performance</b><small>Last 7 days⌄</small></div><div className="chart-area"><div className="chart-grid"><i /><i /><i /><i /></div><svg viewBox="0 0 420 105" preserveAspectRatio="none"><defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#9bbfe0" stopOpacity=".35" /><stop offset="100%" stopColor="#9bbfe0" stopOpacity="0" /></linearGradient></defs><path d="M0 82 C35 78 42 56 75 64 S120 80 150 49 S205 58 230 37 S280 55 315 24 S370 40 420 8 L420 105 L0 105Z" fill="url(#chartFill)" /><path d="M0 82 C35 78 42 56 75 64 S120 80 150 49 S205 58 230 37 S280 55 315 24 S370 40 420 8" fill="none" stroke="#719fc9" strokeWidth="2.5" /></svg></div><div className="chart-labels"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div></div>
        <div className="dashboard-table"><b>Recent activity</b><div><span>Website redesign</span><small className="task-done">Completed</small></div><div><span>Mobile application</span><small className="task-progress">In progress</small></div></div>
      </div>
    </div>
  )
}

function ResourceDemo() {
  return (
    <div className="demo-window resource-demo">
      <div className="resource-top"><div className="resource-brand"><Users size={15} /> talent<span>hub.</span></div><span className="resource-status"><i /> AVAILABLE TALENT</span></div>
      <div className="resource-heading"><small>PEOPLE POWER YOUR IDEAS</small><h4>Meet your next<br /><em>great teammate.</em></h4><p>Connect with skilled professionals ready to build what's next.</p></div>
      <div className="resource-team">
        <div className="resource-person"><div className="person-avatar avatar-dev"><Code2 size={25} /></div><b>Alex Morgan</b><span>Frontend Developer</span><small>React · JavaScript</small><i>Available</i></div>
        <div className="resource-person"><div className="person-avatar avatar-design"><Star size={25} /></div><b>Sarah Chen</b><span>UI/UX Designer</span><small>Figma · Product Design</small><i>Available</i></div>
        <div className="resource-person"><div className="person-avatar avatar-tech"><BriefcaseBusiness size={25} /></div><b>Ryan Patel</b><span>Backend Engineer</span><small>Node.js · APIs</small><i>Available</i></div>
      </div>
      <div className="resource-footer"><span>THE RIGHT SKILLS. THE RIGHT PEOPLE.</span><span>EXPLORE TALENT ↗</span></div>
    </div>
  )
}

const DEMOS = [WebsiteDemo, MobileDemo, DashboardDemo, ResourceDemo]

export default function Services() {
  return (
    <section id="services" className="sec">
      <Reveal className="head">
        <p className="eyebrow">What we do</p>
        <h2>Our Services</h2>
      </Reveal>
      <div className="services">
        {SERVICES.slice(0, 4).map((s, i) => {
          const Demo = DEMOS[i]
          return (
            <Reveal key={s.title} dir={i % 2 ? 'right' : 'left'} className={`svc ${i % 2 ? 'flip' : ''}`}>
              <div className="svc-text">
                <div className="ico"><Icon name={s.icon} size={26} /></div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul>{s.points.map(point => <li key={point}><Check size={15} />{point}</li>)}</ul>
                {s.cta && <a className="btn sm" href={s.cta[1]} target="_blank" rel="noopener noreferrer">{s.cta[0]} <ArrowUpRight size={14} /></a>}
              </div>
              <div className={`svc-demo svc-demo-${i + 1}`}><Demo /></div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
