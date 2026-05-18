import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'TokePet — AI가 토큰을 쓸 때마다, 펫이 자란다';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#0A0A0B',
          backgroundImage:
            'radial-gradient(circle at 20% 20%, rgba(163,230,53,0.25), transparent 50%)',
          padding: 80,
          color: '#F4F4F5',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: 999,
              background: '#A3E635',
            }}
          />
          <span style={{ fontSize: 22, color: '#A1A1AA' }}>TokePet</span>
        </div>
        <div style={{ display: 'flex' }}>
          <h1
            style={{
              fontSize: 88,
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              fontWeight: 500,
              margin: 0,
            }}
          >
            AI가 토큰을 쓸 때마다,
            <br />
            펫이 <span style={{ color: '#A3E635' }}>자란다.</span>
          </h1>
        </div>
        <p style={{ fontSize: 26, color: '#A1A1AA', margin: 0 }}>
          macOS · Windows · 무료로 시작
        </p>
      </div>
    ),
    { ...size },
  );
}
