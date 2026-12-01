// Nav.jsx — Moss Creek Landscaping Navigation
const Nav = ({ page, setPage }) => {
  const [scrolled, setScrolled] = React.useState(false);
  const [servicesOpen, setServicesOpen] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (p) => { setMobileOpen(false); setPage(p); };
  const goPath = (path) => {
    setMobileOpen(false); setServicesOpen(false);
    window.history.pushState({}, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };
  const scheduleCTA = () => { go('Contact'); setTimeout(() => document.getElementById('estimate-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 120); };

  const services = [
    { label: 'Landscape Design', path: '/landscape-design' },
    { label: 'Hardscaping', path: '/hardscaping' },
    { label: 'Tree Care', path: '/tree-care' },
    { label: 'Irrigation & Drainage', path: '/irrigation-drainage' },
  ];
  const linkStyle = (active) => ({
    fontFamily: "'Source Sans 3', system-ui, sans-serif", fontSize: 11, fontWeight: 600,
    letterSpacing: '0.08em', textTransform: 'uppercase', color: active ? '#2d5626' : '#3d2b1f',
    background: 'none', border: 'none', cursor: 'pointer', padding: '4px 0', position: 'relative',
  });
  const underline = (active) => active ? <span style={{ position: 'absolute', bottom: -2, left: 0, right: 0, height: 1.5, background: '#2d5626', borderRadius: 1 }} /> : null;
  const ctaStyle = {
    fontFamily: "'Source Sans 3', system-ui, sans-serif", fontSize: 11, fontWeight: 600,
    letterSpacing: '0.08em', textTransform: 'uppercase', background: '#2d5626', color: '#f4f1eb',
    border: '2px solid #2d5626', borderRadius: 4, padding: '9px 20px', cursor: 'pointer', transition: 'background 200ms ease',
  };

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      height: '72px', background: '#f4f1eb', borderBottom: '1px solid #e0d9c8',
      boxShadow: scrolled ? '0 2px 16px rgba(30,59,30,0.13)' : '0 1px 6px rgba(30,59,30,0.07)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 40px', transition: 'box-shadow 300ms ease',
    }}>
      <button onClick={() => go('Home')} style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
        <img src="../../assets/MCL-logo-optimized.webp" alt="Moss Creek Landscaping" style={{ width: 44, height: 44, borderRadius: '50%', objectFit: 'cover' }} />
        <div style={{ textAlign: 'left' }}>
          <div style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: 18, fontWeight: 600, color: '#1e3b1e', letterSpacing: '0.01em' }}>Moss Creek Landscaping</div>
          <div style={{ fontFamily: "'Source Sans 3', system-ui, sans-serif", fontSize: 8, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#6b4f35', marginTop: 1 }}>Richardson, TX &amp; North Texas</div>
        </div>
      </button>

      {/* Desktop nav */}
      <div className="mc-nav-desktop" style={{ display: 'flex', gap: 22, alignItems: 'center' }}>
        <button onClick={() => go('Home')} style={linkStyle(page === 'Home')}>Home{underline(page === 'Home')}</button>
        <button onClick={() => go('About')} style={linkStyle(page === 'About')}>About{underline(page === 'About')}</button>
        <div style={{ position: 'relative' }} onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
          <button onClick={() => go('Services')} style={linkStyle(page === 'Services')}>Services <span style={{ fontSize: 8 }}>▼</span>{underline(page === 'Services')}</button>
          {servicesOpen && (
            <div style={{ position: 'absolute', top: '100%', left: -14, marginTop: 8, background: '#f4f1eb', border: '1px solid #e0d9c8', borderRadius: 4, boxShadow: '0 8px 24px rgba(30,59,30,0.15)', padding: '8px 0', minWidth: 216, zIndex: 120 }}>
              {services.map(s => (
                <button key={s.path} onClick={() => goPath(s.path)}
                  style={{ display: 'block', width: '100%', textAlign: 'left', fontFamily: "'Source Sans 3', system-ui, sans-serif", fontSize: 12.5, color: '#3d2b1f', background: 'none', border: 'none', cursor: 'pointer', padding: '9px 18px' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#ede8dc'}
                  onMouseLeave={e => e.currentTarget.style.background = 'none'}
                >{s.label}</button>
              ))}
            </div>
          )}
        </div>
        <button onClick={() => go('OurWork')} style={linkStyle(page === 'OurWork')}>Our Work{underline(page === 'OurWork')}</button>
        <button onClick={() => go('Contact')} style={linkStyle(page === 'Contact')}>Contact{underline(page === 'Contact')}</button>
        <a href="tel:+19728000155" style={{ fontFamily: "'Source Sans 3', system-ui, sans-serif", fontSize: 13.5, fontWeight: 600, color: '#2d5626', textDecoration: 'none', letterSpacing: '0.01em' }}>(972) 800-0155</a>
        <button onClick={scheduleCTA} style={ctaStyle}
          onMouseEnter={e => e.target.style.background = '#1e3b1e'}
          onMouseLeave={e => e.target.style.background = '#2d5626'}
        >Schedule a Consultation</button>
      </div>

      {/* Mobile hamburger */}
      <button className="mc-nav-burger" aria-label="Menu" onClick={() => setMobileOpen(o => !o)}
        style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', padding: 6, flexDirection: 'column', gap: 5 }}>
        <span style={{ width: 24, height: 2, background: '#1e3b1e', display: 'block' }} />
        <span style={{ width: 24, height: 2, background: '#1e3b1e', display: 'block' }} />
        <span style={{ width: 24, height: 2, background: '#1e3b1e', display: 'block' }} />
      </button>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="mc-nav-mobilemenu" style={{ position: 'absolute', top: 72, left: 0, right: 0, background: '#f4f1eb', borderBottom: '1px solid #e0d9c8', boxShadow: '0 10px 24px rgba(30,59,30,0.15)', padding: '10px 0 18px', zIndex: 110 }}>
          {[['Home', 'Home'], ['About', 'About'], ['Our Work', 'OurWork'], ['Contact', 'Contact'], ['Blog', 'Blog']].map(([label, p]) => (
            <button key={p} onClick={() => go(p)} style={{ display: 'block', width: '100%', textAlign: 'left', fontFamily: "'Source Sans 3', system-ui, sans-serif", fontSize: 14, fontWeight: 600, letterSpacing: '0.04em', color: '#1e3b1e', background: 'none', border: 'none', cursor: 'pointer', padding: '12px 32px' }}>{label}</button>
          ))}
          <div style={{ fontFamily: "'Source Sans 3', system-ui, sans-serif", fontSize: 9, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#6b8c5a', padding: '10px 32px 4px' }}>Services</div>
          {services.map(s => (
            <button key={s.path} onClick={() => goPath(s.path)} style={{ display: 'block', width: '100%', textAlign: 'left', fontFamily: "'Source Sans 3', system-ui, sans-serif", fontSize: 13.5, color: '#3d2b1f', background: 'none', border: 'none', cursor: 'pointer', padding: '9px 44px' }}>{s.label}</button>
          ))}
          <div style={{ padding: '14px 32px 4px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <a href="tel:+19728000155" style={{ fontFamily: "'Source Sans 3', system-ui, sans-serif", fontSize: 15, fontWeight: 600, color: '#2d5626', textDecoration: 'none' }}>(972) 800-0155</a>
            <button onClick={scheduleCTA} style={{ ...ctaStyle, padding: '12px 20px' }}>Schedule a Consultation</button>
          </div>
        </div>
      )}
    </nav>
  );
};

Object.assign(window, { Nav });
