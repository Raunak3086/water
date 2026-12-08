import { ImageResponse } from 'next/og';

export const alt =
  'Envirotec Enterprises — RO Repair Shop & Water Purifier Service in Aurangabad, Bihar';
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
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '60px',
          background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 50%, #bfdbfe 100%)',
          color: '#0f172a',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              display: 'flex',
              background: '#2563eb',
              color: '#ffffff',
              padding: '10px 24px',
              borderRadius: '999px',
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            Aurangabad, Bihar • Since 2014
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 26,
              fontWeight: 700,
              color: '#1e3a8a',
            }}
          >
            Call: +91 98734 06777
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '18px',
          }}
        >
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.1,
              color: '#0f172a',
            }}
          >
            Envirotec Enterprises
          </div>
          <div
            style={{
              fontSize: 38,
              fontWeight: 700,
              color: '#1d4ed8',
              lineHeight: 1.25,
            }}
          >
            RO Repair Shop &amp; Water Purifier Service Center
          </div>
          <div
            style={{
              fontSize: 26,
              color: '#334155',
              lineHeight: 1.4,
            }}
          >
            Same-Day RO Repair • Filter &amp; Membrane Change • AMC • Water Softeners • Commercial RO
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '2px solid #93c5fd',
            paddingTop: '24px',
            fontSize: 22,
            color: '#1e293b',
          }}
        >
          <div>29, Sinha College Road, near Devkriti Resort, Ramdiha, Aurangabad 824101</div>
          <div style={{ fontWeight: 700, color: '#2563eb' }}>envirotecenterprises.online</div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
