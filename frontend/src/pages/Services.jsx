import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

const services = [
  { icon: '🎊', title: 'Weddings', desc: 'We make your dream wedding a reality — from decorations to catering everything handled with love. Your special day deserves every bit of perfection and we ensure just that.' },
  { icon: '💼', title: 'Corporate Events', desc: 'Professional corporate event management — conferences, seminars and team events handled perfectly. We create the right professional ambience for your brand.' },
  { icon: '🎂', title: 'Birthday Parties', desc: 'Making your birthday extra special with creative themes, stunning decorations and unforgettable memories that will be talked about for years.' },
  { icon: '💑', title: 'Anniversary Celebrations', desc: 'We make the span of your journey even more beautiful on your special day. Every milestone deserves a grand and heartfelt celebration.' },
  { icon: '👶', title: 'Baby Showers', desc: 'A baby is the dream of every couple. We make the best effort to make your ceremony beautiful for your little one\'s first celebration.' },
  { icon: '🎭', title: 'Cultural Events', desc: 'We create divine cultural moments and make the environment more devotional and meaningful. Experience traditions celebrated with grandeur.' },
  { icon: '🎓', title: 'College Festivals', desc: 'We create the perfect student vibe with smooth and professional management — zero disturbance guaranteed. Energy and professionalism combined.' },
  { icon: '💍', title: 'Engagement Ceremonies', desc: 'The first step in your wedding journey. We make the ceremony as beautiful as your bond — a perfect start to a lifelong commitment.' },
  { icon: '🎖️', title: 'Retirement Events', desc: 'A fully respectful celebration of the big journey you have made — honoring every moment of a distinguished career with dignity and joy.' },
  { icon: '🚀', title: 'Product Launches', desc: 'We create the perfect stage and atmosphere for your product launch — making your brand shine in front of the right audience with professional setup.' },
]

export default function Services() {
  return (
    <>
      <style>{`
        .page-hero {
          background: linear-gradient(160deg, var(--deep), #2D0E00);
          padding: 140px 0 80px;
          text-align: center;
          position: relative; overflow: hidden;
        }
        .page-hero::before {
          content: '';
          position: absolute; inset: 0;
          background: radial-gradient(ellipse at center, rgba(201,145,58,0.08) 0%, transparent 70%);
        }
        .page-hero-content { position: relative; z-index: 2; }
        .page-hero-label { color: var(--gold); font-size: 12px; letter-spacing: 4px; text-transform: uppercase; font-weight: 600; margin-bottom: 16px; }
        .page-hero h1 { font-size: clamp(2.2rem, 5vw, 3.5rem); color: var(--white); }
        .page-hero p { color: rgba(255,255,255,0.6); font-size: 1.1rem; max-width: 540px; margin: 16px auto 0; line-height: 1.7; }

        .services-full-grid {
          display: grid; grid-template-columns: repeat(2, 1fr);
          gap: 28px; margin-top: 16px;
        }
        .service-full-card {
          background: var(--white);
          border: 1px solid var(--border);
          border-radius: 20px; padding: 36px;
          display: flex; gap: 24px; align-items: flex-start;
          transition: all 0.3s ease;
        }
        .service-full-card:hover {
          transform: translateY(-4px);
          border-color: var(--gold);
          box-shadow: var(--shadow);
        }
        .service-full-icon {
          font-size: 48px; flex-shrink: 0;
          width: 80px; height: 80px;
          background: var(--gold-pale);
          border-radius: 16px;
          display: flex; align-items: center; justify-content: center;
        }
        .service-full-content {}
        .service-full-title { font-family: var(--font-display); font-size: 1.3rem; color: var(--deep); margin-bottom: 10px; }
        .service-full-desc { font-size: 14px; color: var(--text-muted); line-height: 1.8; }
        .service-full-link {
          display: inline-flex; align-items: center; gap: 4px;
          font-size: 13px; color: var(--gold); font-weight: 600;
          margin-top: 12px; transition: gap 0.2s;
        }
        .service-full-link:hover { gap: 8px; }

        @media (max-width: 760px) {
          .services-full-grid { grid-template-columns: 1fr; }
          .service-full-card { flex-direction: column; }
          .service-full-icon { width: 60px; height: 60px; font-size: 32px; }
        }
      `}</style>

      <section className="page-hero">
        <div className="container page-hero-content">
          <div className="page-hero-label">What We Offer</div>
          <h1>Our Event Services</h1>
          <p>From weddings to corporate events — Happilee Events offers 10 professional event management services in Srikakulam.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="services-full-grid">
            {services.map(s => (
              <div key={s.title} className="service-full-card">
                <div className="service-full-icon">{s.icon}</div>
                <div className="service-full-content">
                  <div className="service-full-title">{s.title}</div>
                  <div className="service-full-desc">{s.desc}</div>
                  <Link to="/contact" className="service-full-link">Book Now <ChevronRight size={14} /></Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages CTA */}
      <section style={{ background: 'var(--gold-pale)', padding: '70px 0', textAlign: 'center' }}>
        <div className="container">
          <div className="section-label">Our Packages</div>
          <h2 className="section-title">Affordable Packages for Every Occasion</h2>
          <div className="gold-divider" style={{ margin: '16px auto 24px' }} />
          <p className="section-subtitle" style={{ margin: '0 auto 32px' }}>We have a package that fits your budget and vision perfectly.</p>
          <Link to="/packages" className="btn btn-primary">View Packages <ChevronRight size={16} /></Link>
        </div>
      </section>
    </>
  )
}
