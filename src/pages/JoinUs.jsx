
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, ArrowRight, BriefcaseBusiness, Sparkles } from 'lucide-react'
import Logo from '../components/Logo'

const initialForm = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  linkedin: '',
  role: '',
  experience: '',
  portfolio: '',
  resume: '',
}

export default function JoinUs() {
  const [form, setForm] = useState(initialForm)

  const update = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const submit = (e) => {
    e.preventDefault()

    const subject = encodeURIComponent(`Career Application - ${form.role}`)
    const body = encodeURIComponent(
      `CAREER APPLICATION\n\n` +
      `Name: ${form.firstName} ${form.lastName}\n` +
      `Email: ${form.email}\n` +
      `Phone: ${form.phone}\n` +
      `LinkedIn: ${form.linkedin}\n` +
      `Role: ${form.role}\n` +
      `Experience: ${form.experience}\n` +
      `Portfolio: ${form.portfolio}\n` +
      `Resume: ${form.resume}\n`
    )

    window.location.href = `mailto:info@pugarch.in?subject=${subject}&body=${body}`
  }

  return (
    <div className="join-page">
      <header className="join-header">
        <Link to="/" aria-label="PugArch home">
          <Logo height={38} className='footer-logo' />
        </Link>
        <Link to="/" className="join-back">
          <ArrowLeft size={16} /> Back to website
        </Link>
      </header>

      <main className="join-main">
        <section className="join-hero">
          <div className="join-hero-copy">
            <p className="eyebrow">CAREERS / OPPORTUNITIES</p>
            <h1>Be a Part of the <span>PugArch Journey.</span></h1>
            <p className="join-description">
              We believe great technology begins with curious minds and
              ambitious people. Bring your ideas, skills and passion.
              Let's build what's next, together.
            </p>
            <div className="join-points">
              <span><Sparkles size={15} /> Create meaningful technology</span>
              <span><BriefcaseBusiness size={15} /> Grow with a collaborative team</span>
            </div>
          </div>

          <div className="join-visual" aria-hidden="true">
            <div className="join-visual-grid" />
            <div className="join-orbit join-orbit-one" />
            <div className="join-orbit join-orbit-two" />
            <div className="join-orbit join-orbit-three" />
            <div className="join-visual-core">
              <span>PA</span>
              <small>BUILD THE FUTURE</small>
            </div>
            <span className="join-coordinate coordinate-one">21.1458° N</span>
            <span className="join-coordinate coordinate-two">INNOVATION / 001</span>
          </div>
        </section>

        <section className="join-form-section">
          <div className="join-form-heading">
            <div>
              <p className="eyebrow">YOUR NEXT CHAPTER</p>
              <h2>Let's get to know you.</h2>
              <p>Share a few details and tell us where you see yourself contributing.</p>
            </div>
            <span className="join-form-number">01 — APPLICATION</span>
          </div>

          <form className="join-form" onSubmit={submit}>
            <div className="join-field-row">
              <label>
                First Name <span>*</span>
                <input name="firstName" value={form.firstName} onChange={update} placeholder="Your first name" required />
              </label>
              <label>
                Last Name <span>*</span>
                <input name="lastName" value={form.lastName} onChange={update} placeholder="Your last name" required />
              </label>
            </div>

            <label>
              Email Address <span>*</span>
              <input type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com" required />
            </label>

            <div className="join-field-row">
              <label>
                Phone Number <span>*</span>
                <input type="tel" name="phone" value={form.phone} onChange={update} placeholder="+91 00000 00000" required />
              </label>
              <label>
                LinkedIn Profile URL
                <input type="url" name="linkedin" value={form.linkedin} onChange={update} placeholder="https://linkedin.com/in/..." />
              </label>
            </div>

            <div className="join-field-row">
              <label>
                Role / Position <span>*</span>
                <select name="role" value={form.role} onChange={update} required>
                  <option value="">Select a position</option>
                  <option>Frontend Developer</option>
                  <option>Backend Developer</option>
                  <option>Full Stack Developer</option>
                  <option>Mobile App Developer</option>
                  <option>UI / UX Designer</option>
                  <option>Digital Marketing</option>
                  <option>Business Development</option>
                  <option>Other</option>
                </select>
              </label>
              <label>
                Experience
                <select name="experience" value={form.experience} onChange={update}>
                  <option value="">Select experience</option>
                  <option>Fresher</option>
                  <option>Less than 1 year</option>
                  <option>1–2 years</option>
                  <option>3–5 years</option>
                  <option>5+ years</option>
                </select>
              </label>
            </div>

            <label>
              Portfolio URL
              <input type="url" name="portfolio" value={form.portfolio} onChange={update} placeholder="https://yourportfolio.com" />
            </label>

            <label>
              Resume / CV URL
              <input type="url" name="resume" value={form.resume} onChange={update} placeholder="Link to your resume or CV" />
            </label>

            <div className="join-submit-row">
              <p>By applying, you agree to be contacted about your application.</p>
              <button type="submit">
                Apply Now <ArrowUpRight size={18} />
              </button>
            </div>
          </form>
        </section>

        <section className="join-bottom">
          <div>
            <p className="eyebrow">HAVE A QUESTION?</p>
            <h2>Let's start a conversation.</h2>
            <a href="mailto:info@pugarch.in">info@pugarch.in <ArrowUpRight size={15} /></a>
          </div>
          <Link to="/" className="join-home-link">
            Explore PugArch <ArrowRight size={17} />
          </Link>
        </section>
      </main>

      <footer className="join-footer">
        <span>© 2026 PugArch Technology Pvt. Ltd.</span>
        <Link to="/">Return to homepage <ArrowUpRight size={14} /></Link>
      </footer>
    </div>
  )
}
