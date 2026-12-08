import { ImageResponse } from 'next/og';
import { PixelMark } from '@/lib/brandIcon';

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          padding: 44,
          background: '#181425',
          color: '#ffffff',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: 48,
            borderRadius: 24,
            background: '#262b44',
            border: '2px solid #3a4466',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', gap: 12 }}>
              <div style={{ display: 'flex', padding: '8px 18px', borderRadius: 8, background: '#124e89', color: '#ffffff', fontSize: 17, fontWeight: 700 }}>
                BASE L2
              </div>
              <div style={{ display: 'flex', padding: '8px 18px', borderRadius: 8, background: '#be4a2f', color: '#ffffff', fontSize: 17, fontWeight: 700 }}>
                TRAP ARCADE
              </div>
              <div style={{ display: 'flex', padding: '8px 18px', borderRadius: 8, background: '#3a4466', border: '1px solid #5a6988', color: '#c0cbdc', fontSize: 17, fontWeight: 700 }}>
                VI • EN • ES • JA
              </div>
            </div>

            <div
              style={{
                width: 84,
                height: 84,
                borderRadius: 0,
                background: '#0099db',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <PixelMark width={50} />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontSize: 72, fontWeight: 800, letterSpacing: -1.5 }}>FARBASE RUSH</div>
            <div style={{ fontSize: 26, color: '#c0cbdc' }}>
              3 Campaign Worlds • Daily Seeded Challenge • Verified FID Leaderboard
            </div>
          </div>

          <div style={{ display: 'flex', gap: 20 }}>
            <div
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
                padding: '22px 26px',
                borderRadius: 14,
                background: '#181425',
                border: '1px solid #3a4466',
              }}
            >
              <div style={{ fontSize: 22, fontWeight: 700, color: '#fee761' }}>Daily Global Map (UTC)</div>
              <div style={{ fontSize: 17, color: '#8b9bb4' }}>Identical traps for every player • Top 10 daily ranking</div>
            </div>

            <div
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
                padding: '22px 26px',
                borderRadius: 14,
                background: '#181425',
                border: '1px solid #3a4466',
              }}
            >
              <div style={{ fontSize: 22, fontWeight: 700, color: '#be4a2f' }}>Tactile Precision Platformer</div>
              <div style={{ fontSize: 17, color: '#8b9bb4' }}>Dodge hidden blocks, rug-pulls &amp; patrolling FUD bots</div>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: { 'Cache-Control': 'public, max-age=86400' },
    }
  );
}
