
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import Logo from './Logo'

export default function LegalLayout({ title, subtitle, updated, children }) {
  return (
    <div className="legal-page">
      <header className="legal-header">
        <Link to="/" aria-label="PugArch home">
          <Logo height={36} />
        </Link>
        <Link to="/" className="legal-back">
          <ArrowLeft size={16} />
          Back to website
        </Link>
      </header>

      <main className="legal-main">
        <div className="legal-heading">
          <p className="eyebrow">PugArch Technology Pvt. Ltd.</p>
          <h1>{title}</h1>
          {subtitle && <p className="legal-subtitle">{subtitle}</p>}
          {updated && <p className="legal-updated">Last updated: {updated}</p>}
        </div>

        <article className="legal-content">
          {children}
        </article>

        <footer className="legal-footer">
          <span>© 2026 PugArch Technology Pvt. Ltd.</span>
          <Link to="/">
            Return to homepage <ArrowUpRight size={14} />
          </Link>
        </footer>
      </main>
    </div>
  )
}
