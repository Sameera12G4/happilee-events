import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Phone } from 'lucide-react'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [location])

  const links = [
    { to: '/', label: 'Home' },
    { to: '/services', label: 'Services' },
    { to: '/packages', label: 'Packages' },
    { to: '/gallery', label: 'Gallery' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ]

  const active = (to) =>
    location.pathname === to ? 'nav-link active' : 'nav-link'

  return (
    <>
      <style>{`
        .navbar {
          position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
          transition: all 0.3s ease;
          padding: 18px 0;
        }
        .navbar.scrolled {
          background: rgba(26,10,0,0.97);
          backdrop-filter: blur(12px);
          padding: 12px 0;
          box-shadow: 0 2px 30px rgba(0,0,0,0.3);
        }
        .nav-inner {
          max-width: 1200px; margin: 0 auto; padding: 0 24px;
          display: flex; align-items: center; justify-content: space-between;
        }
        .logo { display: flex; align-items: center; gap: 10px; }
        .logo-icon {
          width: 40px; height: 40px;
          background: linear-gradient(135deg, var(--gold), var(--gold-light));
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-family: var(--font-display); font-weight: 900; font-size: 18px;
          color: var(--deep);
        }
        .logo-text { font-family: var(--font-display); }
        .logo-name { display: block; font-size: 1.25rem; font-weight: 700; color: var(--gold); line-height: 1; }
        .logo-tag { display: block; font-size: 10px; color: rgba(255,255,255,0.5); letter-spacing: 2px; text-transform: uppercase; }
        .nav-links { display: flex; align-items: center; gap: 8px; }
        .nav-link {
          font-size: 14px; font-weight: 500; color: rgba(255,255,255,0.8);
          padding: 8px 14px; border-radius: 50px;
          transition: all 0.2s;
        }
        .nav-link:hover, .nav-link.active {
          color: var(--gold); background: rgba(201,145,58,0.1);
        }
        .nav-cta {
          display: flex; align-items: center; gap: 8px;
          background: linear-gradient(135deg, var(--gold), var(--gold-light));
          color: var(--deep) !important;
          padding: 9px 18px !important; border-radius: 50px !important;
          font-weight: 600 !important; font-size: 13px !important;
        }
        .nav-cta:hover { transform: translateY(-1px); box-shadow: 0 4px 15px rgba(201,145,58,0.4); background: rgba(201,145,58,0.1) !important; }
        .hamburger {
          display: none; background: none; border: none; cursor: pointer;
          color: var(--gold); padding: 4px;
        }
        .mobile-nav {
          display: none; position: fixed; top: 0; left: 0; right: 0; bottom: 0;
          background: var(--deep); z-index: 999;
          flex-direction: column; align-items: center; justify-content: center;
          gap: 8px;
        }
        .mobile-nav.open { display: flex; }
        .mobile-close {
          position: absolute; top: 20px; right: 24px;
          background: none; border: none; cursor: pointer; color: var(--gold);
        }
        .mobile-link {
          font-family: var(--font-display); font-size: 2rem; font-weight: 700;
          color: rgba(255,255,255,0.8); padding: 8px 24px;
          transition: color 0.2s;
        }
        .mobile-link:hover, .mobile-link.active { color: var(--gold); }
        .mobile-divider { width: 40px; height: 2px; background: var(--gold); opacity: 0.3; margin: 8px 0; }
        @media (max-width: 860px) {
          .nav-links { display: none; }
          .hamburger { display: block; }
        }
      `}</style>

      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <div className="nav-inner">
          <Link to="/" className="logo">
            <div className="logo-icon">H</div>
            <div className="logo-text">
              <span className="logo-name">Happilee Events</span>
              <span className="logo-tag">Srikakulam</span>
            </div>
          </Link>

          <div className="nav-links">
            {links.map(l => (
              <Link key={l.to} to={l.to} className={active(l.to)}>{l.label}</Link>
            ))}
            <a href="tel:+91XXXXXXXXXX" className="nav-link nav-cta">
              <Phone size={14} /> Call Now
            </a>
          </div>

          <button className="hamburger" onClick={() => setOpen(true)}>
            <Menu size={26} />
          </button>
        </div>
      </nav>

      <div className={`mobile-nav${open ? ' open' : ''}`}>
        <button className="mobile-close" onClick={() => setOpen(false)}>
          <X size={30} />
        </button>
        <div style={{ fontSize: 24, color: 'var(--gold)', fontFamily: 'var(--font-display)', marginBottom: 24 }}>
          🎊 Happilee Events
        </div>
        {links.map(l => (
          <Link key={l.to} to={l.to} className={`mobile-link${location.pathname === l.to ? ' active' : ''}`}>
            {l.label}
          </Link>
        ))}
        <div className="mobile-divider" />
        <a href="tel:+91XXXXXXXXXX" className="btn btn-primary" style={{ marginTop: 12 }}>
          <Phone size={16} /> Call Us Now
        </a>
      </div>
    </>
  )
}
