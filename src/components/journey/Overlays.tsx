'use client';

import { forwardRef, type CSSProperties, type ReactNode } from 'react';
import { FOUNDATION_PANELS, HEADER_IN_REF, Quad } from './design';
import { ABOUT_COPY, FOUNDATION_COPY, HERO_COPY } from './content';
import { quadMatrix } from './homography';
import {
  INDUSTRIES,
  type IndustryIconKey,
  type IndustryKey,
  type PrototypeKey,
  getPortalsForIndustry,
} from '../../data/pugarchData';

export const DISPLAY_FONT = 'var(--font-journey-display), "Archivo", system-ui, sans-serif';
export const BODY_FONT = 'var(--font-inter), "Inter", system-ui, sans-serif';
const INK = '#08080a';

export interface Actions {
  onWork: () => void;
  onAbout: () => void;
  onOpenSandbox?: (proto: PrototypeKey) => void;
}

/** Positions a child using reference-image pixels. */
const at = (x: number, y: number, extra: CSSProperties = {}): CSSProperties => ({
  position: 'absolute',
  left: x,
  top: y - HEADER_IN_REF,
  ...extra,
});

/** A line of text locked to the reference's exact width. */
function Line({ x, y, width, size, weight = 700, fill = INK, stretch = '125%', anchor = 'middle', children }: {
  x: number; y: number; width: number; size: number; weight?: number; fill?: string;
  stretch?: string; anchor?: 'start' | 'middle'; children: ReactNode;
}) {
  return (
    <text
      x={x}
      y={y - HEADER_IN_REF}
      textAnchor={anchor}
      textLength={width}
      lengthAdjust="spacingAndGlyphs"
      style={{ font: `${weight} ${size}px ${DISPLAY_FONT}`, fontStretch: stretch, fill }}
    >
      {children}
    </text>
  );
}

const svgLayer: CSSProperties = { position: 'absolute', inset: 0, overflow: 'visible', pointerEvents: 'none' };

function Paragraph({ x, y, lines, size, line, centre = true, width }: {
  x: number;
  y: number;
  lines: readonly string[];
  size: number;
  line: number;
  centre?: boolean;
  width?: number;
}) {
  return (
    <p
      style={at(x, y, {
        margin: 0,
        width,
        font: `400 ${size}px/${line}px ${BODY_FONT}`,
        color: '#17181c',
        textAlign: centre ? 'center' : 'left',
        transform: centre ? 'translateX(-50%)' : undefined,
        whiteSpace: width ? 'normal' : 'nowrap',
      })}
    >
      {lines.map((l, i) => (
        <span key={i} style={{ display: 'block' }}>{l}</span>
      ))}
    </p>
  );
}

const pillButton: CSSProperties = {
  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, height: 50,
  borderRadius: 999, border: 0, background: '#050506', color: '#fff', cursor: 'pointer',
  font: `600 16px ${BODY_FONT}`,
};

function ScrollCue({ x, y, side = false }: { x: number; y: number; side?: boolean }) {
  return (
    <div
      aria-hidden="true"
      style={at(x, y, {
        display: 'flex', flexDirection: side ? 'row' : 'column', alignItems: 'center', gap: side ? 12 : 6,
        font: `400 14px ${BODY_FONT}`, color: '#17181c', whiteSpace: 'nowrap',
        transform: side ? undefined : 'translateX(-50%)',
      })}
    >
      <svg width="22" height="38" viewBox="0 0 22 38" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="1" y="1" width="20" height="36" rx="10" />
        <path d="M11 8v6" />
      </svg>
      Scroll to explore
    </div>
  );
}

export const HeroCopy = forwardRef<HTMLDivElement, Actions>(function HeroCopy({ onWork, onAbout }, ref) {
  return (
    <div ref={ref} style={{ position: 'absolute', inset: 0 }}>
      <svg width="1672" height="875" style={svgLayer} aria-hidden="true">
        <path d="M490 128H706M971 128H1181" stroke="#5a5c65" />
      </svg>
      <div
        style={at(838, 178, {
          transform: 'translateX(-50%)', width: 246, height: 32, boxSizing: 'border-box', borderRadius: 999,
          border: '1px solid #55575f', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
          font: `500 17px ${BODY_FONT}`, color: INK,
        })}
      >
        <span aria-hidden="true">✦</span>
        {HERO_COPY.eyebrow.join(' • ')}
      </div>
      <h1 aria-label={HERO_COPY.headline.join(' ')} style={{ margin: 0 }}>
        <svg width="1672" height="875" style={svgLayer} aria-hidden="true">
          <Line x={835} y={312} width={528} size={76}>{HERO_COPY.headline[0]}</Line>
          <Line x={836} y={387} width={594} size={76}>{HERO_COPY.headline[1]}</Line>
          <Line x={840} y={459} width={398} size={76} fill="#55565d">{HERO_COPY.headline[2]}</Line>
        </svg>
      </h1>
      <Paragraph x={835} y={485} lines={HERO_COPY.description} size={21} line={28} />
      <button type="button" onClick={onWork} style={at(650, 566, { ...pillButton, width: 196 })}>
        Explore Our Work <span aria-hidden="true">→</span>
      </button>
      <button
        type="button"
        onClick={onAbout}
        style={at(887, 571, {
          display: 'flex', alignItems: 'center', gap: 20, height: 42, padding: 0, border: 0,
          background: 'none', cursor: 'pointer', font: `600 16px ${BODY_FONT}`, color: INK,
        })}
      >
        About Us
        <span aria-hidden="true" style={{ width: 42, height: 42, borderRadius: 999, border: '1px solid #222', display: 'grid', placeItems: 'center', fontSize: 12 }}>▶</span>
      </button>
      <ScrollCue x={835} y={842} />
    </div>
  );
});

export const AboutCopy = forwardRef<HTMLDivElement, Actions>(function AboutCopy({ onWork }, ref) {
  const [first, second] = ABOUT_COPY.headline;
  return (
    <div ref={ref} style={{ position: 'absolute', inset: 0 }}>
      <div
        style={at(88, 213, {
          width: 104, height: 32, boxSizing: 'border-box', borderRadius: 999, border: '1px solid #8b8d96',
          display: 'grid', placeItems: 'center', font: `600 18px ${BODY_FONT}`, color: INK,
        })}
      >
        {ABOUT_COPY.eyebrow}
      </div>
      <div aria-hidden="true" style={at(201, 228, { width: 178, height: 1, background: 'linear-gradient(90deg,#777,transparent)' })} />
        <h2 aria-label={ABOUT_COPY.headline.join(' ')} style={{ margin: 0 }}>
          <svg width="1672" height="875" style={svgLayer} aria-hidden="true">
            <Line x={87} y={329} width={475} size={58} weight={600} stretch="100%" anchor="start">
              {first}
            </Line>
            <Line x={87} y={390} width={400} size={58} weight={600} stretch="100%" anchor="start" fill="#5c5e68">
              {second}
            </Line>
          </svg>
        </h2>

        <Paragraph
          x={88}
          y={425}
          lines={ABOUT_COPY.description}
          size={16}
          line={22}
          centre={false}
          width={650}
        />
      {ABOUT_COPY.certifications.map(([code, label], i) => (
        <div
          key={code}
          style={at([163, 360, 561][i], 640, {
            transform: 'translateX(-50%)', textAlign: 'center', whiteSpace: 'nowrap', color: INK,
          })}
        >
          <svg width="34" height="38" viewBox="0 0 34 38" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
            <path d="M17 2l14 5v11c0 9-6 15-14 18C9 33 3 27 3 18V7z" />
            <path d="M11 19l4 4 8-8" />
          </svg>
          <div style={{ font: `700 19px/24px ${BODY_FONT}`, marginTop: 2 }}>{code}</div>
          <div style={{ font: `400 14px/18px ${BODY_FONT}` }}>{label}</div>
        </div>
      ))}
      {[261, 459].map((x) => (
        <div key={x} aria-hidden="true" style={at(x, 642, { width: 1, height: 87, background: '#777983' })} />
      ))}
      <button type="button" onClick={onWork} style={at(89, 750, { ...pillButton, width: 182, height: 45 })}>
        Explore Our Work <span aria-hidden="true">→</span>
      </button>
      <ScrollCue x={89} y={848} side />
    </div>
  );
});

const ICONS = {
  target: <><circle cx="15" cy="17" r="11" /><circle cx="15" cy="17" r="5" /><path d="M15 17L28 4M22 4h6v6" /></>,
  eye: <><path d="M2 16c4-7 9-10 14-10s10 3 14 10c-4 7-9 10-14 10S6 23 2 16z" /><circle cx="16" cy="16" r="5" /></>,
  gem: <path d="M8 5h16l6 8-14 15L2 13zM2 13h28M11 13l5 15 5-15M8 5l3 8 5-8 5 8 3-8" />,
};

const WORK_SECTOR_ICONS: Record<IndustryIconKey, ReactNode> = {
  government: <><path d="M4 12.5L16 5l12 7.5H4z" /><path d="M7.5 12.5v10.5M13 12.5v10.5M19 12.5v10.5M24.5 12.5v10.5M3.5 23h25M2.5 26.5h27" /></>,
  fmcg: <><path d="M4 6.5h3.5l2.8 12.5h14.2l2.6-9H8.6" /><circle cx="12" cy="24" r="2" /><circle cx="22.5" cy="24" r="2" /><path d="M12 13.5h9.5" /></>,
  school: <><path d="M9.5 14l6.5-4.5 6.5 4.5v12.5h-13V14z" /><path d="M4.5 17.5h5v9h-5v-9zm18 0h5v9h-5v-9z" /><circle cx="16" cy="16" r="1.7" /></>,
  facility: <><rect x="5" y="6" width="22" height="20" rx="2.5" /><path d="M5 11.5h22" /><circle cx="16" cy="19" r="3" /></>,
  mining: <><path d="M6 26L16 9.5 26 26H6z" /><path d="M12.5 26l3.5-7 3.5 7M20.5 9.5V6H26v10.5" /></>,
  security: <><path d="M16 3.5l9.5 4v7.8c0 6.4-4 11.2-9.5 13.2-5.5-2-9.5-6.8-9.5-13.2V7.5l9.5-4z" /><circle cx="16" cy="12.5" r="2.7" /></>,
  agriculture: <><path d="M16 19.5v-10c0-3 2.7-4.8 6.2-4.3 0 3.5-2.2 6.2-6.2 6.2" /><path d="M16 13.3c-3.5 0-5.8-2.2-5.8-5.3 3.4-.4 5.8 1.4 5.8 5.3z" /><path d="M6 23.5h12.5c2.2 0 4-1.4 5.8-3.2" /></>,
  logistics: <><path d="M9.5 9H20v11.5H9.5V9zM20 12.5h4.5l2.7 3.6v4.4H20v-8z" /><circle cx="13.5" cy="23.2" r="2.1" /><circle cx="23.8" cy="23.2" r="2.1" /></>,
  other: <><rect x="4.5" y="4.5" width="9.5" height="9.5" rx="2" /><rect x="18" y="4.5" width="9.5" height="9.5" rx="2" /><rect x="4.5" y="18" width="9.5" height="9.5" rx="2" /><path d="M22.8 18v9.5M18 22.8h9.5" /></>,
};

/** Each panel is authored flat at this size, then projected onto its reference quad. */
const PANEL_W = 360;
const PANEL_H = 200;

function FoundationPanel({ quad, index }: { quad: Quad; index: number }) {
  const panel = FOUNDATION_COPY.panels[index];
  const local = quad.map(([x, y]) => [x, y - HEADER_IN_REF]) as Quad;
  return (
    <div data-float-panel style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      <article
        style={{
          position: 'absolute', left: 0, top: 0, width: PANEL_W, height: PANEL_H, transformOrigin: '0 0',
          transform: quadMatrix(PANEL_W, PANEL_H, local), boxSizing: 'border-box', borderRadius: 14,
          border: '2px solid rgba(255,255,255,.95)',
          background: 'linear-gradient(135deg,rgba(255,255,255,.5),rgba(196,199,210,.42) 55%,rgba(255,255,255,.55))',
          backdropFilter: 'blur(5px)', WebkitBackdropFilter: 'blur(5px)',
          boxShadow: '0 24px 40px -18px rgba(30,32,44,.35), inset 0 0 18px rgba(255,255,255,.7)',
        }}
      >
        <div style={{ position: 'absolute', left: 48, top: 44, width: 58, height: 58, borderRadius: 12, background: '#15161b', display: 'grid', placeItems: 'center' }}>
          <svg width="34" height="34" viewBox="0 0 32 32" fill="none" stroke="#fff" strokeWidth="2" aria-hidden="true">
            {ICONS[panel.icon]}
          </svg>
        </div>
        <h3 style={{ position: 'absolute', left: 128, top: 56, margin: 0, font: `700 25px/30px ${BODY_FONT}`, color: INK, whiteSpace: 'nowrap' }}>
          {panel.title}
        </h3>
        <p style={{ position: 'absolute', left: 128, top: 96, margin: 0, font: `400 13px/20px ${BODY_FONT}`, letterSpacing: -0.2, color: '#15161b', whiteSpace: 'nowrap' }}>
          {panel.lines.map((l) => (
            <span key={l} style={{ display: 'block' }}>{l}</span>
          ))}
        </p>
        <div aria-hidden="true" style={{ position: 'absolute', left: 128, top: 172, width: 32, height: 2, background: INK }} />
      </article>
    </div>
  );
}

export const FoundationCopy = forwardRef<HTMLDivElement>(function FoundationCopy(_, ref) {
  return (
    <div ref={ref} style={{ position: 'absolute', inset: 0 }}>
      <div
        style={at(836, 125, {
          transform: 'translateX(-50%)', width: 188, height: 26, boxSizing: 'border-box', borderRadius: 999,
          border: '1px solid #33343a', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          font: `500 14px ${BODY_FONT}`, color: INK, whiteSpace: 'nowrap',
        })}
      >
        <span aria-hidden="true">●</span>
        {FOUNDATION_COPY.eyebrow}
      </div>
      <h2 aria-label={FOUNDATION_COPY.headline} style={{ margin: 0 }}>
        <svg width="1672" height="875" style={svgLayer} aria-hidden="true">
          <Line x={836} y={232} width={630} size={62}>{FOUNDATION_COPY.headline}</Line>
        </svg>
      </h2>
      <Paragraph x={836} y={256} lines={FOUNDATION_COPY.description} size={18.5} line={26} />
      <div aria-hidden="true" style={at(836, 328, { width: 1, height: 22, background: '#44454d' })} />
      {FOUNDATION_PANELS.map((quad, i) => (
        <FoundationPanel key={i} quad={quad} index={i} />
      ))}
      <ScrollCue x={836} y={806} />
    </div>
  );
});

const GLASS_SURFACE: CSSProperties = {
  borderRadius: 16,
  border: '2px solid rgba(255,255,255,0.95)',
  background: 'linear-gradient(135deg, rgba(255,255,255,0.54), rgba(196,199,210,0.42) 55%, rgba(255,255,255,0.58))',
  backdropFilter: 'blur(7px)',
  WebkitBackdropFilter: 'blur(7px)',
  boxShadow: '0 24px 40px -18px rgba(30,32,44,0.34), inset 0 0 18px rgba(255,255,255,0.72)',
};

export interface WorkCopyProps extends Actions {
  selectedIndustry: IndustryKey;
  onSelectIndustry: (id: IndustryKey) => void;
}

/** Scene 4 overlay inside the 1672 x 875 Three.js stage: Left floating industries + Right 3D-tilted vertical floating portals. */
export const WorkCopy = forwardRef<HTMLDivElement, WorkCopyProps>(function WorkCopy(
  { selectedIndustry, onSelectIndustry, onWork, onOpenSandbox },
  ref,
) {
  const activeIndustry = INDUSTRIES.find((i) => i.id === selectedIndustry) ?? INDUSTRIES[0];
  const portals = getPortalsForIndustry(selectedIndustry);

  return (
    <div ref={ref} style={{ position: 'absolute', inset: 0 }}>
      {/* Flanking hairline rules matching HeroCopy */}
      <svg width="1672" height="875" style={svgLayer} aria-hidden="true">
        <path d="M475 56H685M987 56H1197" stroke="#5a5c65" />
      </svg>

      {/* Eyebrow pill */}
      <div
        style={at(836, 108, {
          transform: 'translateX(-50%)', width: 274, height: 28, boxSizing: 'border-box', borderRadius: 999,
          border: '1px solid #33343a', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          font: `500 14px ${BODY_FONT}`, color: INK, whiteSpace: 'nowrap',
        })}
      >
        <span aria-hidden="true">✦</span>
        Industries • Deployed Portals
      </div>

      {/* Stretched Archivo Display Headline matching Hero & Foundation (fixed word spacing) */}
      <h2 aria-label="Our Work." style={{ margin: 0 }}>
        <svg width="1672" height="875" style={svgLayer} aria-hidden="true">
          <Line x={726} y={200} width={152} size={62}>{`Our`}</Line>
          <Line x={934} y={200} width={220} size={62} fill="#55565d">{`Work.`}</Line>
        </svg>
      </h2>

      <Paragraph
        x={836}
        y={220}
        lines={[`${activeIndustry.name} — ${activeIndustry.capability}`]}
        size={17}
        line={24}
      />

      {/* Left Floating Frosted-Glass Industries Rail (compact width, no counts) */}
      <div
        role="tablist"
        aria-orientation="vertical"
        aria-label="Industries we serve"
        style={at(218, 274, {
          width: 318,
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
          pointerEvents: 'auto',
        })}
      >
        {INDUSTRIES.map((industry, idx) => {
          const isSelected = industry.id === selectedIndustry;
          return (
            <button
              key={industry.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              data-work-industry-btn
              data-idx={idx}
              onClick={() => onSelectIndustry(industry.id)}
              style={{
                ...(isSelected
                  ? GLASS_SURFACE
                  : {
                      borderRadius: 13,
                      border: '1.5px solid rgba(255,255,255,0.68)',
                      background: 'linear-gradient(135deg, rgba(255,255,255,0.32), rgba(196,199,210,0.22))',
                      backdropFilter: 'blur(5px)',
                      WebkitBackdropFilter: 'blur(5px)',
                      boxShadow: '0 10px 22px -14px rgba(30,32,44,0.22)',
                    }),
                display: 'flex',
                alignItems: 'center',
                gap: 11,
                width: '100%',
                height: 52,
                padding: '0 13px',
                cursor: 'pointer',
                textAlign: 'left',
                color: INK,
                willChange: 'transform',
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 9,
                  background: isSelected ? '#15161b' : 'rgba(255,255,255,0.62)',
                  color: isSelected ? '#ffffff' : '#2a2c33',
                  display: 'grid',
                  placeItems: 'center',
                  flexShrink: 0,
                }}
              >
                <svg width="20" height="20" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2">
                  {WORK_SECTOR_ICONS[industry.icon]}
                </svg>
              </span>
              <span style={{ flex: 1, minWidth: 0 }}>
                <span
                  style={{
                    display: 'block',
                    font: `700 15px/18px ${BODY_FONT}`,
                    color: INK,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {industry.name}
                </span>
                <span
                  style={{
                    display: 'block',
                    font: `400 11.5px/15px ${BODY_FONT}`,
                    color: '#464852',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {industry.subtitle}
                </span>
              </span>
            </button>
          );
        })}

        <div style={{ marginTop: 10 }}>
          <button
            type="button"
            onClick={onWork}
            style={{ ...pillButton, height: 42, padding: '0 22px', fontSize: 14 }}
          >
            Explore All Work <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      {/* Right Vertical 3D-Perspective Aperture: Narrower Tilted Frosted-Glass Portal Cards */}
      <div
        data-work-aperture
        style={at(590, 260, {
          width: 840,
          height: 610,
          position: 'absolute',
          overflow: 'hidden',
          perspective: '1200px',
          perspectiveOrigin: '25% 50%',
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)',
          pointerEvents: 'none',
        })}
      >
        {portals.map((portal, idx) => {
          const isLive = portal.status !== 'platform';
          return (
            <div
              key={`${selectedIndustry}-${portal.id}`}
              data-work-portal-card
              data-card-index={idx}
              data-card-count={portals.length}
              style={{
                position: 'absolute',
                left: 24,
                right: 136,
                top: 0,
                height: 178,
                transformStyle: 'preserve-3d',
                transformOrigin: 'left center',
                pointerEvents: 'auto',
                willChange: 'transform, opacity',
              }}
            >
              <article
                className="transition-all duration-300 ease-out hover:-translate-y-1.5 hover:scale-[1.015]"
                style={{
                  ...GLASS_SURFACE,
                  width: '100%',
                  height: '100%',
                  boxSizing: 'border-box',
                  padding: '18px 20px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                {/* Top Row: Icon + Title + Domain + Status Capsule (no index numbers) */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14, minWidth: 0 }}>
                    <div
                      aria-hidden="true"
                      style={{
                        width: 46,
                        height: 46,
                        borderRadius: 11,
                        background: '#15161b',
                        color: '#ffffff',
                        display: 'grid',
                        placeItems: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <svg width="24" height="24" viewBox="0 0 32 32" fill="none" stroke="#fff" strokeWidth="2">
                        {WORK_SECTOR_ICONS[activeIndustry.icon]}
                      </svg>
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <h3
                        style={{
                          margin: 0,
                          font: `700 24px/28px ${DISPLAY_FONT}`,
                          fontStretch: '112%',
                          color: INK,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {portal.name}
                      </h3>
                      <div
                        style={{
                          marginTop: 3,
                          font: `500 12px/16px ui-monospace, Menlo, monospace`,
                          letterSpacing: '0.06em',
                          color: '#464852',
                        }}
                      >
                        {portal.domain}
                      </div>
                    </div>
                  </div>

                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      padding: '5px 12px',
                      borderRadius: 999,
                      font: `600 11px/1 ui-monospace, Menlo, monospace`,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      background: isLive ? '#050506' : 'rgba(255,255,255,0.52)',
                      color: isLive ? '#ffffff' : '#17181c',
                      border: isLive ? '1px solid #050506' : '1px solid #55575f',
                      flexShrink: 0,
                    }}
                  >
                    <span aria-hidden="true">{isLive ? '●' : '○'}</span>
                    {isLive ? 'Live Portal' : 'Platform Suite'}
                  </span>
                </div>

                {/* Bottom Row: Capability Capsules + Actions */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}>
                    {portal.highlights?.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          padding: '3px 9px',
                          borderRadius: 999,
                          border: '1px solid rgba(85,87,95,0.38)',
                          background: 'rgba(255,255,255,0.48)',
                          font: `500 11px/15px ${BODY_FONT}`,
                          color: '#17181c',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
                    <a
                      href={portal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        ...pillButton,
                        height: 34,
                        padding: '0 15px',
                        fontSize: 12.5,
                        textDecoration: 'none',
                      }}
                    >
                      {isLive ? 'Visit Portal' : 'Open Preview'} <span aria-hidden="true">→</span>
                    </a>

                    {portal.protoKey && onOpenSandbox && (
                      <button
                        type="button"
                        onClick={() => onOpenSandbox(portal.protoKey!)}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 10,
                          background: 'none',
                          border: 0,
                          padding: 0,
                          cursor: 'pointer',
                          font: `600 13px ${BODY_FONT}`,
                          color: INK,
                        }}
                      >
                        Sandbox
                        <span
                          aria-hidden="true"
                          style={{
                            width: 32,
                            height: 32,
                            borderRadius: 999,
                            border: '1px solid #222',
                            display: 'grid',
                            placeItems: 'center',
                            fontSize: 10,
                          }}
                        >
                          ▶
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            </div>
          );
        })}
      </div>
    </div>
  );
});
