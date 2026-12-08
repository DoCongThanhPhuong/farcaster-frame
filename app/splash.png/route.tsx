import { ImageResponse } from 'next/og';
import { PixelMark } from '@/lib/brandIcon';

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#181425',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'sans-serif',
          color: '#ffffff',
        }}
      >
        <div
          style={{
            width: 168,
            height: 168,
            borderRadius: 0,
            background: '#0099db',
            border: '8px solid #181425',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 32,
            position: 'relative',
          }}
        >
          <PixelMark width={110} />
        </div>
        <div style={{ fontSize: 38, fontWeight: 800, marginBottom: 8, letterSpacing: -0.5 }}>FARBASE RUSH</div>
        <div style={{ fontSize: 20, color: '#8b9bb4' }}>Trap Arcade &amp; Daily Leaderboard</div>
      </div>
    ),
    {
      width: 600,
      height: 600,
      headers: { 'Cache-Control': 'public, max-age=86400' },
    }
  );
}
