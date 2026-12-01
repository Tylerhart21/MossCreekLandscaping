// Hero.jsx — Moss Creek Landscaping Hero Section
const Hero = ({ setPage }) => {
  return (
    <section style={{ position: 'relative', height: '100vh', minHeight: 600, overflow: 'hidden' }}>
      {/* Background photo */}
      <img
        src="../../assets/rose-arch-garden.webp"
        alt="Beautiful landscaped garden"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
      />
      {/* Green-tinted overlay */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(160deg, rgba(28,25,22,0.72) 0%, rgba(30,32,28,0.5) 55%, rgba(42,39,36,0.32) 100%)' }} />

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 1, height: '100%',
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: '0 60px', maxWidth: 900,
      }}>
        <div style={{ fontFamily: "'Source Sans 3', system-ui, sans-serif", fontSize: 11, fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#a8c49a', marginBottom: 22 }}>
          Family-Owned · Richardson, TX &amp; North Texas
        </div>
        <h1 style={{
          fontFamily: "'Source Serif 4', Georgia, serif",
          fontSize: 'clamp(44px, 6vw, 76px)',
          fontWeight: 400, lineHeight: 1.08, letterSpacing: '-0.02em',
          color: '#f4f1eb', marginBottom: 22,
        }}>
          Rooted in Craftsmanship.
        </h1>
        <p style={{
          fontFamily: "'Source Sans 3', system-ui, sans-serif", fontSize: 18,
          color: 'rgba(244,241,235,0.9)', lineHeight: 1.7, maxWidth: 560, marginBottom: 40,
        }}>
          Family-owned landscape design, hardscaping, and outdoor living in Richardson, Texas, serving homeowners and businesses throughout North Texas.
        </p>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <button onClick={() => { setPage('Contact'); setTimeout(() => document.getElementById('estimate-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120); }} style={{
            fontFamily: "'Source Sans 3', system-ui, sans-serif", fontSize: 12, fontWeight: 600,
            letterSpacing: '0.08em', textTransform: 'uppercase',
            background: '#2d5626', color: '#f4f1eb',
            border: '2px solid #2d5626', borderRadius: 4, padding: '14px 32px', cursor: 'pointer',
            boxShadow: '0 4px 20px rgba(30,59,30,0.35)', transition: 'background 200ms',
          }}
            onMouseEnter={e => e.currentTarget.style.background = '#1e3b1e'}
            onMouseLeave={e => e.currentTarget.style.background = '#2d5626'}
          >Schedule a Consultation</button>
          <button onClick={() => setPage('OurWork')} style={{
            fontFamily: "'Source Sans 3', system-ui, sans-serif", fontSize: 12, fontWeight: 600,
            letterSpacing: '0.08em', textTransform: 'uppercase',
            background: 'transparent', color: '#f4f1eb',
            border: '2px solid rgba(244,241,235,0.6)', borderRadius: 4, padding: '14px 32px', cursor: 'pointer',
            transition: 'border-color 200ms, background 200ms',
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#f4f1eb'; e.currentTarget.style.background = 'rgba(244,241,235,0.1)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(244,241,235,0.6)'; e.currentTarget.style.background = 'transparent'; }}
          >View Our Work</button>
        </div>
      </div>

      {/* Bottom scroll hint */}
      <div style={{
        position: 'absolute', bottom: 36, left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
      }}>
        <div style={{ fontFamily: "'Source Sans 3', system-ui, sans-serif", fontSize: 9, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(244,241,235,0.5)' }}>Scroll</div>
        <div style={{ width: 1, height: 36, background: 'rgba(244,241,235,0.3)' }} />
      </div>
    </section>
  );
};

Object.assign(window, { Hero });
