import { ImageResponse } from 'next/og';
import { clientProfile } from '@/data/profile';

export const size = { width: 64, height: 64 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#141413',
          borderRadius: 16,
          color: '#F9F8F4',
          fontSize: 28,
          fontWeight: 800,
          letterSpacing: '-0.05em',
          fontFamily: 'sans-serif',
        }}
      >
        <span>{clientProfile.monogram}</span>
        <span style={{ color: '#9A6B3E' }}>.</span>
      </div>
    ),
    { ...size }
  );
}
