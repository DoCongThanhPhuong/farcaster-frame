import { ImageResponse } from 'next/og';
import { PixelMark } from '@/lib/brandIcon';

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#0099db',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        <PixelMark width={880} head />
      </div>
    ),
    {
      width: 1024,
      height: 1024,
      headers: { 'Cache-Control': 'public, max-age=86400' },
    }
  );
}
