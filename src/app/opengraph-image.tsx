import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Lysergic Systems | Neural Infrastructure';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#030303',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Background Grid Effect */}
        <div style={{ position: 'absolute', inset: 0, opacity: 0.1, backgroundImage: 'radial-gradient(#6366f1 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '40px' }}>
          <div style={{ width: '80px', height: '80px', background: '#6366f1', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyItems: 'center' }}>
             <span style={{ color: 'white', fontSize: '40px', fontWeight: 'bold', marginLeft: '25px' }}>L</span>
          </div>
          <h1 style={{ fontSize: '100px', fontWeight: 'bold', color: 'white', letterSpacing: '-0.05em', fontStyle: 'italic', textTransform: 'uppercase' }}>
            Lysergic <span style={{ color: '#6366f1', fontStyle: 'normal' }}>Systems</span>
          </h1>
        </div>
        
        <p style={{ fontSize: '32px', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.3em' }}>
          Autonomous Neural Infrastructure
        </p>
      </div>
    ),
    { ...size }
  );
}
