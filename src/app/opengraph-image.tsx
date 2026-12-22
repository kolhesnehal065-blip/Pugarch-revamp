import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'PugArch Technology Pvt. Ltd. — Intelligent Enterprise & GovTech Solutions';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#1A1115',
          backgroundImage:
            'radial-gradient(circle at 85% 20%, rgba(100, 27, 52, 0.55) 0%, transparent 55%), radial-gradient(circle at 15% 85%, rgba(212, 163, 115, 0.2) 0%, transparent 50%)',
          padding: '64px 72px',
          color: '#FAF7F2',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '52px',
              height: '52px',
              borderRadius: '14px',
              backgroundColor: '#641B34',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '28px',
              fontWeight: 800,
              color: '#FAF7F2',
            }}
          >
            P
          </div>
          <div style={{ fontSize: '26px', fontWeight: 700, letterSpacing: '0.04em', color: '#D4A373' }}>
            PUGARCH TECHNOLOGY PVT. LTD.
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '960px' }}>
          <div style={{ fontSize: '58px', fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.02em' }}>
            Intelligent Enterprise &amp; GovTech Solutions
          </div>
          <div style={{ fontSize: '26px', lineHeight: 1.4, color: '#D6CFC9' }}>
            High-precision web, mobile, GIS, and AI-powered platforms for enterprises, field teams, and public-sector institutions.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(250, 247, 242, 0.15)',
            paddingTop: '24px',
            fontSize: '20px',
            color: '#D4A373',
          }}
        >
          <div>ISO 9001:2015 • ISO/IEC 20000-1:2018</div>
          <div>www.pugarch.in</div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
