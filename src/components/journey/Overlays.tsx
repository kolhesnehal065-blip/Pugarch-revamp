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
  borderRadius: 999, border: '1px solid #B81020', background: 'linear-gradient(135deg, #502870 0%, #B81020 100%)',
  color: '#fff', cursor: 'pointer', font: `600 16px ${BODY_FONT}`,
  boxShadow: '0 14px 28px -10px rgba(80, 40, 112, 0.45)',
};

function ScrollCue({ x, y, side = false }: { x: number; y: number; side?: boolean }) {
  return (
    <div
      aria-hidden="true"
      style={at(x, y, {
        display: 'flex', flexDirection: side ? 'row' : 'column', alignItems: 'center', gap: side ? 12 : 6,
        font: `500 14px ${BODY_FONT}`, color: '#502870', whiteSpace: 'nowrap',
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
        <path d="M490 128H706M971 128H1181" stroke="#A574C8" strokeOpacity="0.65" />
      </svg>
      <div
        style={at(838, 178, {
          transform: 'translateX(-50%)', width: 246, height: 32, boxSizing: 'border-box', borderRadius: 999,
          border: '1px solid #A574C8', background: 'rgba(80, 40, 112, 0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
          font: `600 16px ${BODY_FONT}`, color: '#502870',
        })}
      >
        <span aria-hidden="true" style={{ color: '#B81020' }}>✦</span>
        {HERO_COPY.eyebrow.join(' • ')}
      </div>
      <h1 aria-label={HERO_COPY.headline.join(' ')} style={{ margin: 0 }}>
        <svg width="1672" height="875" style={svgLayer} aria-hidden="true">
          <Line x={835} y={312} width={528} size={76}>{HERO_COPY.headline[0]}</Line>
          <Line x={836} y={387} width={594} size={76}>{HERO_COPY.headline[1]}</Line>
          <Line x={840} y={459} width={398} size={76} fill="#B81020">{HERO_COPY.headline[2]}</Line>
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
          background: 'none', cursor: 'pointer', font: `600 16px ${BODY_FONT}`, color: '#502870',
        })}
      >
        About Us
        <span aria-hidden="true" style={{ width: 42, height: 42, borderRadius: 999, border: '1.5px solid #E0506A', background: 'rgba(247, 243, 245, 0.75)', color: '#B81020', display: 'grid', placeItems: 'center', fontSize: 12 }}>▶</span>
      </button>
      <ScrollCue x={835} y={842} />
    </div>
  );
});

export const AboutCopy = forwardRef<HTMLDivElement, Actions>(function AboutCopy(_, ref) {
  const [first, second] = ABOUT_COPY.headline;
  return (
    <div ref={ref} style={{ position: 'absolute', inset: 0 }}>
      <div
        style={at(40, 172, {
          width: 616,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
        })}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, width: '100%' }}>
          <div
            style={{
              height: 32,
              padding: '0 18px',
              boxSizing: 'border-box',
              borderRadius: 999,
              border: '1px solid rgba(165, 116, 200, 0.5)',
              background: 'rgba(247, 243, 245, 0.55)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              font: `600 13px ${BODY_FONT}`,
              letterSpacing: '0.02em',
              whiteSpace: 'nowrap',
              color: '#502870',
              flexShrink: 0,
            }}
          >
            <span aria-hidden="true" style={{ color: '#B81020', marginRight: 8 }}>
              ✦
            </span>
            {ABOUT_COPY.eyebrow}
          </div>
          <div
            aria-hidden="true"
            style={{
              width: 178,
              height: 1,
              background: 'linear-gradient(90deg, rgba(165,116,200,0.55), transparent)',
            }}
          />
        </div>

        <h2
          style={{
            margin: '22px 0 0',
            fontFamily: 'var(--font-jakarta), "Plus Jakarta Sans", sans-serif',
            fontSize: 54,
            fontWeight: 700,
            lineHeight: 1.06,
            letterSpacing: '-0.03em',
            color: INK,
          }}
        >
          <span style={{ display: 'block' }}>{first}</span>
          <span style={{ display: 'block', color: '#B81020' }}>{second}</span>
        </h2>

        <div
          style={{
            marginTop: 24,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            maxWidth: 590,
          }}
        >
          {ABOUT_COPY.description.map((paragraph, i) => (
            <p
              key={i}
              style={{
                margin: 0,
                font: `400 17px/26px ${BODY_FONT}`,
                color: '#17181c',
                textAlign: 'left',
              }}
            >
              {paragraph.split(/(ISO-aligned)/).map((part, j) =>
                part === 'ISO-aligned' ? (
                  <span key={j} style={{ whiteSpace: 'nowrap' }}>{part}</span>
                ) : (
                  part
                ),
              )}
            </p>
          ))}
        </div>

        <div
          style={{
            marginTop: 26,
            width: '100%',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: 12,
            alignItems: 'stretch',
          }}
        >
          {ABOUT_COPY.certifications.map((cert) => (
            <div
              key={cert.code}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                padding: '10px 10px 13px',
                borderRadius: 16,
                border: '1px solid rgba(165, 116, 200, 0.38)',
                background: 'rgba(255, 255, 255, 0.92)',
                boxShadow: '0 12px 28px -16px rgba(80, 40, 112, 0.3)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
              }}
            >
              <img
                src={cert.image}
                alt={cert.code}
                width={92}
                height={92}
                style={{
                  display: 'block',
                  width: 92,
                  height: 92,
                  objectFit: 'contain',
                  flexShrink: 0,
                }}
              />
              <div
                style={{
                  font: `700 13.5px/17px ${BODY_FONT}`,
                  color: INK,
                  marginTop: 6,
                  whiteSpace: 'nowrap',
                }}
              >
                {cert.code}
              </div>
              <div
                style={{
                  font: `400 11.5px/15px ${BODY_FONT}`,
                  color: '#4a4d57',
                  marginTop: 2,
                  whiteSpace: 'nowrap',
                }}
              >
                {cert.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <ScrollCue x={40} y={848} side />
    </div>
  );
});

const ICONS = {
  target: <><circle cx="15" cy="17" r="11" /><circle cx="15" cy="17" r="5" /><path d="M15 17L28 4M22 4h6v6" /></>,
  eye: <><path d="M2 16c4-7 9-10 14-10s10 3 14 10c-4 7-9 10-14 10S6 23 2 16z" /><circle cx="16" cy="16" r="5" /></>,
  gem: <path d="M8 5h16l6 8-14 15L2 13zM2 13h28M11 13l5 15 5-15M8 5l3 8 5-8 5 8 3-8" />,
};

export const WORK_SECTOR_ICONS: Record<IndustryIconKey, ReactNode> = {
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
const PANEL_W = 432;
const PANEL_H = 232;

function FoundationPanel({ quad, index }: { quad: Quad; index: number }) {
  const panel = FOUNDATION_COPY.panels[index];
  const local = quad.map(([x, y]) => [x, y - HEADER_IN_REF]) as Quad;
  return (
    <div data-float-panel style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      <article
        style={{
          position: 'absolute', left: 0, top: 0, width: PANEL_W, height: PANEL_H, transformOrigin: '0 0',
          transform: quadMatrix(PANEL_W, PANEL_H, local), boxSizing: 'border-box', borderRadius: 16,
          overflow: 'hidden',
          border: '1.5px solid #A574C8',
          background: 'linear-gradient(135deg,rgba(245,242,255,.82),rgba(221,208,255,.55) 55%,rgba(255,255,255,.78))',
          backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
          boxShadow: '0 24px 42px -18px rgba(75,46,131,.26), inset 0 0 18px rgba(255,255,255,.78)',
        }}
      >
        <div style={{ position: 'absolute', left: 30, top: 42, width: 60, height: 60, borderRadius: 14, background: 'linear-gradient(135deg, #502870, #B81020)', display: 'grid', placeItems: 'center', boxShadow: '0 10px 20px -8px rgba(75,46,131,.45)' }}>
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#fff" strokeWidth="2" aria-hidden="true">
            {ICONS[panel.icon]}
          </svg>
        </div>
        <h3 style={{ position: 'absolute', left: 110, right: 26, top: 42, margin: 0, font: `700 29px/33px ${BODY_FONT}`, color: INK }}>
          {panel.title}
        </h3>
        <p style={{ position: 'absolute', left: 110, right: 26, top: 86, margin: 0, font: `400 18px/26px ${BODY_FONT}`, letterSpacing: -0.15, color: '#15161b' }}>
          {panel.lines.join(' ')}
        </p>
        <div aria-hidden="true" style={{ position: 'absolute', left: 110, bottom: 28, width: 40, height: 3, background: '#B81020' }} />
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
          border: '1px solid rgba(165, 116, 200, 0.5)', background: 'rgba(247, 243, 245, 0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          font: `500 14px ${BODY_FONT}`, color: INK, whiteSpace: 'nowrap',
        })}
      >
        <span aria-hidden="true" style={{ color: '#B81020' }}>•</span>
        {FOUNDATION_COPY.eyebrow}
      </div>
      <h2 aria-label={FOUNDATION_COPY.headline} style={{ margin: 0 }}>
        <svg width="1672" height="875" style={svgLayer} aria-hidden="true">
          <Line x={836} y={232} width={630} size={62}>{FOUNDATION_COPY.headline}</Line>
        </svg>
      </h2>
      <Paragraph x={836} y={256} lines={FOUNDATION_COPY.description} size={18.5} line={26} />
      <div aria-hidden="true" style={at(836, 328, { width: 1, height: 22, background: 'rgba(165, 116, 200, 0.55)' })} />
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

/** Scene 4 overlay inside the 1672 x 875 Three.js stage: Balanced 4x2 sector grid matching the portal theme. */
export const WorkCopy = forwardRef<HTMLDivElement, WorkCopyProps>(function WorkCopy(
  { selectedIndustry, onSelectIndustry, onWork },
  ref,
) {
  const activeIndustry = INDUSTRIES.find((i) => i.id === selectedIndustry) ?? INDUSTRIES[0];

  return (
    <div
      ref={ref}
      className="antialiased flex flex-col items-center justify-center w-full h-full"
      style={{
        position: 'absolute',
        inset: 0,
        padding: 'clamp(1rem, 2.2vh, 2.25rem) clamp(1.5rem, 4.5vw, 5rem)',
        boxSizing: 'border-box',
      }}
    >
      <style>{`
        @keyframes work-swap-in {
          from { opacity: 0; transform: translateY(6px); filter: blur(2px); }
          to { opacity: 1; transform: translateY(0); filter: blur(0); }
        }
        @keyframes work-sheen {
          from { transform: translateX(-140%) skewX(-18deg); }
          to { transform: translateX(260%) skewX(-18deg); }
        }
        @keyframes work-icon-float {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-2.5px) scale(1.04); }
        }
        @keyframes work-icon-ring {
          0% { transform: scale(0.92); opacity: 0.5; }
          70%, 100% { transform: scale(1.28); opacity: 0; }
        }
        @keyframes work-sparkle-pulse {
          0%, 100% { transform: scale(1) rotate(0deg); opacity: 1; }
          50% { transform: scale(1.22) rotate(18deg); opacity: 0.78; }
        }
        .work-swap {
          animation: work-swap-in 0.36s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .work-card:hover .work-card-sheen {
          animation: work-sheen 0.85s cubic-bezier(0.22, 1, 0.36, 1) 1;
        }
        .work-icon-active {
          animation: work-icon-float 2.8s ease-in-out infinite;
        }
        .work-icon-halo {
          animation: work-icon-ring 2.3s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }
        .work-sparkle {
          display: inline-block;
          animation: work-sparkle-pulse 2.6s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .work-swap, .work-card:hover .work-card-sheen, .work-icon-active, .work-icon-halo, .work-sparkle {
            animation: none;
          }
        }
      `}</style>

      <div className="w-full max-w-[1380px] flex flex-col items-center">
        {/* Header Group */}
        <div className="flex flex-col items-center text-center">
          <div className="mb-4 flex items-center justify-center gap-4">
            <span
              aria-hidden="true"
              className="h-px w-20 bg-gradient-to-l from-[#A574C8]/65 to-transparent"
            />
            <div className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white/88 border border-[#A574C8]/45 px-5 py-1.5 text-[13.5px] uppercase tracking-[0.18em] font-semibold text-[#502870] whitespace-nowrap shadow-[0_8px_22px_-12px_rgba(80,40,112,0.22)] backdrop-blur-md">
              <span aria-hidden="true" className="work-sparkle text-[14px] text-[#B81020]">✦</span>
              <span>Industries</span>
            </div>
            <span
              aria-hidden="true"
              className="h-px w-20 bg-gradient-to-r from-[#A574C8]/65 to-transparent"
            />
          </div>

          <h2
            style={{
              margin: 0,
              textAlign: 'center',
              fontFamily: 'var(--font-jakarta), "Plus Jakarta Sans", sans-serif',
              fontSize: '74px',
              whiteSpace: 'nowrap',
            }}
            className="font-bold tracking-[-0.04em] leading-[1.03] text-[#0B0C0E]"
          >
            Industries{' '}
            <span
              className="bg-gradient-to-r from-[#502870] via-[#8F1B45] to-[#B81020] bg-clip-text text-transparent"
            >
              We Serve
            </span>
          </h2>

          {/* Refined capability subtitle inside a subtle frosted pill */}
          <div className="mt-4 mb-9 inline-flex items-center justify-center gap-3 rounded-full border border-white/95 bg-white/75 px-6 py-2.5 shadow-[0_10px_28px_-16px_rgba(80,40,112,0.2)] backdrop-blur-md min-h-[46px]">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-gradient-to-r from-[#502870] to-[#B81020] shrink-0"
            />
            <p
              key={selectedIndustry}
              style={{ fontSize: '18.5px' }}
              className="work-swap m-0 leading-none text-[#3F434D] whitespace-nowrap"
            >
              <span className="font-semibold text-[#111315]">{activeIndustry.name}</span>
              <span className="mx-2.5 text-[#A574C8]" aria-hidden="true">·</span>
              <span>{activeIndustry.capability}</span>
            </p>
          </div>
        </div>

        {/* Balanced 4x2 Bento Industries Grid (zero orphan slot, equal tile height, no hover arrows) */}
        <div
          role="tablist"
          aria-label="Industries we serve"
          className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          style={{
            gap: '20px',
            pointerEvents: 'auto',
          }}
        >
          {INDUSTRIES.map((industry, idx) => {
            const isSelected = industry.id === selectedIndustry;
            const num = String(idx + 1).padStart(2, '0');
            return (
              <button
                key={industry.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                data-work-industry-btn
                data-idx={idx}
                onClick={() => onSelectIndustry(industry.id)}
                className="group w-full h-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E0506A]/55 rounded-[22px] bg-transparent border-0 p-0"
              >
                <div
                  className={`work-card relative overflow-hidden flex flex-col justify-start w-full h-full min-h-[192px] p-6 rounded-[22px] backdrop-blur-xl transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.985] ${
                    isSelected
                      ? 'bg-white/95 border-[1.5px] border-[#A574C8]/85 shadow-[0_26px_52px_-20px_rgba(80,40,112,0.28),0_10px_24px_-12px_rgba(184,16,32,0.14),inset_0_1px_0_rgba(255,255,255,1)] -translate-y-1.5'
                      : 'bg-white/82 border border-white/95 ring-1 ring-[#A574C8]/20 shadow-[0_10px_26px_-14px_rgba(17,19,21,0.1)] hover:bg-white/95 hover:border-[#A574C8]/65 hover:ring-[#A574C8]/35 hover:shadow-[0_20px_40px_-16px_rgba(80,40,112,0.2)] hover:-translate-y-1.5'
                  }`}
                >
                  {/* Soft ambient top-right radial glow on active tile */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full blur-2xl transition-opacity duration-500 ${
                      isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-65'
                    }`}
                    style={{
                      background:
                        'radial-gradient(circle, rgba(224,80,106,0.2) 0%, rgba(165,116,200,0.12) 55%, transparent 75%)',
                    }}
                  />

                  {/* Hover sheen sweep */}
                  <span
                    aria-hidden="true"
                    className="work-card-sheen pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-[140%] bg-gradient-to-r from-transparent via-white/75 to-transparent"
                  />

                  {/* Animated bottom gradient hairline indicator */}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-6 right-6 h-[2.5px] origin-center rounded-full bg-gradient-to-r from-[#502870] via-[#E0506A] to-[#B81020] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isSelected ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0 group-hover:scale-x-60 group-hover:opacity-45'
                    }`}
                  />

                  {/* Top Row: Icon Tile + Index Badge */}
                  <div className="relative z-10 flex items-start justify-between w-full">
                    <span
                      aria-hidden="true"
                      style={{
                        width: 56,
                        height: 56,
                        borderRadius: 16,
                        display: 'grid',
                        placeItems: 'center',
                        flexShrink: 0,
                      }}
                      className={`relative transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:-rotate-3 ${
                        isSelected
                          ? 'bg-gradient-to-br from-[#502870] via-[#7E1D4B] to-[#B81020] text-white shadow-[0_14px_28px_-10px_rgba(80,40,112,0.55)] work-icon-active'
                          : 'bg-gradient-to-br from-[#F7F2FC] to-[#ECE1F7] border border-[#A574C8]/25 text-[#502870] group-hover:bg-gradient-to-br group-hover:from-[#502870] group-hover:to-[#B81020] group-hover:text-white group-hover:border-transparent'
                      }`}
                    >
                      {isSelected && (
                        <span
                          aria-hidden="true"
                          className="work-icon-halo pointer-events-none absolute inset-0 rounded-[16px] border-2 border-[#E0506A]/55"
                        />
                      )}
                      <svg
                        width="26"
                        height="26"
                        viewBox="0 0 32 32"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="relative z-10"
                      >
                        {WORK_SECTOR_ICONS[industry.icon]}
                      </svg>
                    </span>

                    <span className="inline-flex items-center gap-1.5 pt-1">
                      {isSelected && (
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full bg-gradient-to-r from-[#502870] to-[#B81020]"
                        />
                      )}
                      <span
                        className={`font-mono text-[13px] font-semibold tracking-[0.06em] transition-colors ${
                          isSelected ? 'text-[#B81020]' : 'text-[#A574C8]/80 group-hover:text-[#502870]'
                        }`}
                      >
                        {num}
                      </span>
                    </span>
                  </div>

                  {/* Bottom Text Block */}
                  <div className="relative z-10 mt-5">
                    <span className="block text-[21px] font-bold tracking-[-0.025em] text-[#111315] leading-[1.2]">
                      {industry.name}
                    </span>
                    <span className="block text-[15px] font-normal leading-[1.42] text-[#4A4E59] mt-1.5 min-h-[2.84em]">
                      {industry.subtitle}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Centered CTA (Featured bottom line & product URL removed) */}
        <div className="mt-11 flex flex-col items-center" style={{ pointerEvents: 'auto' }}>
          <button
            type="button"
            onClick={onWork}
            style={{ ...pillButton, height: 58, fontSize: 18 }}
            className="group relative overflow-hidden px-10 font-semibold tracking-[0.01em] shadow-[0_16px_34px_-12px_rgba(80,40,112,0.5)] hover:shadow-[0_22px_42px_-12px_rgba(184,16,32,0.45)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          >
            Explore All Work{' '}
            <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </button>
        </div>
      </div>
    </div>
  );
});
