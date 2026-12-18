
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, ArrowRight, BookOpen } from 'lucide-react'
import Logo from '../components/Logo'

const ARTICLES = [
  {
    number: '01',
    category: 'FIELD SERVICE MANAGEMENT',
    title: 'Unlocking Efficiency and Customer Satisfaction with Field Service Management',
    description: 'Explore how field service management improves operational efficiency, technician coordination and customer satisfaction.',
    highlight: '31% improved service efficiency',
    url: 'https://www.pugarch.in/blog/unlocking-efficiency',
  },
  {
    number: '02',
    category: 'BUSINESS TECHNOLOGY',
    title: 'Field Service Management (FSM) System Software',
    description: 'Discover how FSM software is transforming modern field teams through smarter workflows and connected operations.',
    highlight: '3 use cases for modern field teams',
    url: 'https://www.pugarch.in/blog/fsm-system-software',
  },
  {
    number: '03',
    category: 'EDUCATION & SAFETY',
    title: 'Technology And Child Safety Management',
    description: 'Understand how technology is changing the way safety is managed across education systems and parenting environments.',
    highlight: 'Technology-led safety management',
    url: 'https://www.pugarch.in/blog/child-safety-management',
  },
]

function ArticleVisual({ number }) {
  return (
    <div className={`blog-visual blog-visual-${number}`}>
      <div className="blog-visual-grid" />
      <div className="blog-visual-orbit orbit-a" />
      <div className="blog-visual-orbit orbit-b" />
      <div className="blog-visual-core">
        <BookOpen size={34} strokeWidth={1.2} />
      </div>
      <span className="blog-visual-index">ARTICLE / {number}</span>
      <span className="blog-visual-caption">PUGARCH INSIGHTS</span>
    </div>
  )
}

export default function Blog() {
  return (
    <div className="blog-page">
      <header className="blog-header">
        <Link to="/" aria-label="PugArch home">
          <Logo height={36} />
        </Link>
        <Link to="/" className="blog-back">
          <ArrowLeft size={16} /> Back to website
        </Link>
      </header>

      <main className="blog-main">
        <section className="blog-intro">
          <p className="eyebrow">KNOWLEDGE / IDEAS / PERSPECTIVES</p>
          <h1>Ideas shaping<br /><span>what's next.</span></h1>
          <p className="blog-intro-copy">
            Insights on technology, digital transformation and the ideas
            creating better ways to work and connect.
          </p>
          <div className="blog-intro-meta">
            <span>THE PUGARCH JOURNAL</span>
            <span>01 — 03 / FEATURED ARTICLES</span>
          </div>
        </section>

        <section className="blog-list">
          <div className="blog-section-heading">
            <div>
              <p className="eyebrow">LATEST THINKING</p>
              <h2>Featured articles</h2>
            </div>
            <span>03 ARTICLES</span>
          </div>

          <div className="blog-grid">
            {ARTICLES.map((article) => (
              <article className="blog-card" key={article.number}>
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="blog-card-visual-link"
                  aria-label={`Read ${article.title}`}
                >
                  <ArticleVisual number={article.number} />
                </a>
                <div className="blog-card-content">
                  <div className="blog-card-meta">
                    <span>{article.category}</span>
                    <span>/{article.number}</span>
                  </div>
                  <h3>{article.title}</h3>
                  <p>{article.description}</p>
                  <div className="blog-highlight">{article.highlight}</div>
                  <a
                    className="blog-read-link"
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Read article <ArrowUpRight size={17} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="blog-bottom">
          <div>
            <p className="eyebrow">EXPLORE MORE</p>
            <h2>Curiosity moves<br />everything forward.</h2>
          </div>
          <a
            href="https://www.pugarch.in/blog/all"
            target="_blank"
            rel="noopener noreferrer"
            className="blog-all-link"
          >
            View all articles <ArrowRight size={18} />
          </a>
        </section>
      </main>

      <footer className="blog-footer">
        <span>© 2026 PugArch Technology Pvt. Ltd.</span>
        <Link to="/">Return to homepage <ArrowUpRight size={14} /></Link>
      </footer>
    </div>
  )
}
