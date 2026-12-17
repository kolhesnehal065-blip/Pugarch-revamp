import { useState } from 'react'
import { ChevronLeft, ChevronRight, ExternalLink, ArrowUpRight, Activity, Layers3, ShieldCheck, Zap, Database } from 'lucide-react'
import Reveal from './Reveal'
import Icon from './Icon'
import { PRODUCTS } from '../data/content'

const VISUAL_ICONS = [Activity, Layers3, ShieldCheck, Zap, Database]

function ProductPreview({ product, index }) {
  const VisualIcon = VISUAL_ICONS[index % VISUAL_ICONS.length]

  return (
    <div className={`product-preview product-preview-${index + 1}`}>
      <div className="preview-topbar">
        <div className="preview-brand"><span /><span /><span /></div>
        <div className="preview-url">pugarch.in / product</div>
        <div className="preview-menu"><i /><i /><i /></div>
      </div>
      <div className="preview-content">
        <div className="preview-sidebar">
          <div className="preview-side-logo"><Icon name={product.icon} size={17} /></div>
          <span className="selected"><Activity size={13} /></span>
          <span><Layers3 size={13} /></span>
          <span><Database size={13} /></span>
          <span><ShieldCheck size={13} /></span>
        </div>
        <div className="preview-main">
          <div className="preview-heading">
            <div><small>PRODUCT OVERVIEW</small><b>{product.name}</b></div>
            <span className="preview-live"><i /> LIVE</span>
          </div>
          <div className="preview-hero">
            <div className="preview-hero-copy">
              <small>POWERED BY PUGARCH</small>
              <strong>{product.name}</strong>
              <p>{product.tag}</p>
            </div>
            <div className="preview-symbol"><VisualIcon size={39} strokeWidth={1.25} /></div>
          </div>
          <div className="preview-widgets">
            <div className="preview-widget"><small>OVERVIEW</small><b>01</b><span>Core platform</span></div>
            <div className="preview-widget"><small>EXPERIENCE</small><b>02</b><span>Designed to scale</span></div>
            <div className="preview-widget"><small>TECHNOLOGY</small><b>03</b><span>Built for performance</span></div>
          </div>
          <div className="preview-activity"><div><b>Platform interface</b><span>System overview</span></div><div className="preview-bars"><i /><i /><i /><i /><i /><i /><i /><i /></div></div>
        </div>
      </div>
      <div className="preview-glow" />
    </div>
  )
}

export default function Products() {
  const [active, setActive] = useState(0)
  const total = PRODUCTS.length

  const go = direction => {
    setActive(current => (current + direction + total) % total)
  }

  if (!total) return null

  const previous = (active - 1 + total) % total
  const next = (active + 1) % total
  const product = PRODUCTS[active]

  return (
    <section id="products" className="sec products-section">
      <Reveal className="head">
        <p className="eyebrow">Our work</p>
        <h2>Five products, running in the field.</h2>
      </Reveal>

      <Reveal className="product-showcase">
        <div className="product-stage">
          <button className="product-side product-side-left" onClick={() => go(-1)} aria-label="Previous product">
            <ProductPreview product={PRODUCTS[previous]} index={previous} />
            <span className="side-overlay" />
          </button>

          <div className="product-active" key={active}>
            <ProductPreview product={product} index={active} />
          </div>

          <button className="product-side product-side-right" onClick={() => go(1)} aria-label="Next product">
            <ProductPreview product={PRODUCTS[next]} index={next} />
            <span className="side-overlay" />
          </button>
        </div>

        <div className="product-info" key={`info-${active}`}>
          <div className="product-info-main">
            <span className="product-count">0{active + 1} <i /> 0{total}</span>
            <small>{product.tag}</small>
            <h3>{product.name}</h3>
            <p>{product.text}</p>
            <div className="product-actions">
              {product.url ? (
                <a className="btn sm" href={product.url} target="_blank" rel="noopener noreferrer">Explore product <ExternalLink size={14} /></a>
              ) : (
                <a className="btn sm" href="#contact">Request a demo <ArrowUpRight size={14} /></a>
              )}
              <span className="product-stat">{product.stat || 'PUGARCH TECHNOLOGY'}</span>
            </div>
          </div>

          <div className="product-controls">
            <button onClick={() => go(-1)} aria-label="Previous product"><ChevronLeft size={19} /></button>
            <div className="product-progress">
              {PRODUCTS.map((item, i) => (
                <button key={item.name} className={i === active ? 'active' : ''} onClick={() => setActive(i)} aria-label={`Show ${item.name}`} />
              ))}
            </div>
            <button onClick={() => go(1)} aria-label="Next product"><ChevronRight size={19} /></button>
          </div>
        </div>
      </Reveal>

      <Reveal className="live">
        <span>Also live</span>
        {['www.pugarch.in', 'bhulekh.pugarch.in', 'sahaj.pugarch.in'].map(domain => (
          <a key={domain} href={`https://${domain}/`} target="_blank" rel="noopener noreferrer">{domain}</a>
        ))}
      </Reveal>
    </section>
  )
}
