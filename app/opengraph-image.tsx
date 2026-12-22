import { ImageResponse } from 'next/og';
import { clientProfile } from '@/data/profile';

export const alt = `${clientProfile.fullName} — ${clientProfile.headlineRole}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#F9F8F4',
          color: '#141413',
          padding: '64px 72px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
          <div style={{ display: 'flex', fontSize: 34, fontWeight: 800, letterSpacing: '-0.04em' }}>
            <span>{clientProfile.monogram}</span>
            <span style={{ color: '#9A6B3E' }}>.</span>
          </div>
          <div style={{ fontSize: 18, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#9A6B3E', fontWeight: 600 }}>
            {clientProfile.cities}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ fontSize: 20, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#5E5D58', fontWeight: 600 }}>
            {clientProfile.headlineRole}
          </div>
          <div style={{ display: 'flex', fontSize: 96, fontWeight: 900, lineHeight: 0.92, letterSpacing: '-0.04em' }}>
            <span>{clientProfile.firstName.toUpperCase()}&nbsp;</span>
            <span style={{ color: '#5E5D58' }}>{clientProfile.lastName.toUpperCase()}</span>
            <span style={{ color: '#9A6B3E' }}>.</span>
          </div>
          <div style={{ fontSize: 26, color: '#5E5D58', maxWidth: 880, lineHeight: 1.35 }}>
            {clientProfile.heroQuote}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(20,20,19,0.14)', paddingTop: 22, fontSize: 18, color: '#8C8A83' }}>
          <span>{clientProfile.editionLabel}</span>
          <span style={{ color: '#9A6B3E', fontWeight: 700 }}>{clientProfile.contactEmail}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
