const galleryItems = [
  { emoji: '💍', title: 'Grand Wedding Celebration', caption: 'A dream wedding brought to life — Happilee Events Srikakulam', category: 'Wedding' },
  { emoji: '🎂', title: 'Creative Birthday Decor', caption: 'Creative birthday decoration that made every guest smile', category: 'Birthday' },
  { emoji: '💼', title: 'Corporate Seminar', caption: 'Corporate event managed with precision and professionalism', category: 'Corporate' },
  { emoji: '🎭', title: 'Cultural Celebration', caption: 'Cultural celebration filled with divine moments and devotion', category: 'Cultural' },
  { emoji: '🎓', title: 'College Festival', caption: 'College festival energy — managed perfectly by Happilee Events', category: 'College' },
  { emoji: '💑', title: 'Anniversary Celebration', caption: 'Anniversary celebration — beautiful moments beautifully managed', category: 'Anniversary' },
  { emoji: '👶', title: 'Baby Shower', caption: 'Welcoming the little one with joy and love', category: 'Baby Shower' },
  { emoji: '🚀', title: 'Product Launch', caption: 'A brand launch done with style and professionalism', category: 'Corporate' },
  { emoji: '💍', title: 'Engagement Ceremony', caption: 'The first step, beautifully celebrated', category: 'Engagement' },
  { emoji: '🎊', title: 'Grand Stage Setup', caption: 'Premium stage decoration that wows every guest', category: 'Wedding' },
  { emoji: '🎖️', title: 'Retirement Felicitation', caption: 'Honoring years of service with dignity and joy', category: 'Corporate' },
  { emoji: '🌸', title: 'Floral Decor', caption: 'Stunning floral arrangements tailored to your theme', category: 'Wedding' },
]

const categories = ['All', 'Wedding', 'Birthday', 'Corporate', 'Cultural', 'College', 'Anniversary']

import { useState } from 'react'

const colors = ['#FFF8EC','#FEF0F3','#F0F8FF','#F5FFF0','#FFF0FA','#F0FFFC','#FFFAF0']

export default function Gallery() {
  const [active, setActive] = useState('All')
  const filtered = active === 'All' ? galleryItems : galleryItems.filter(g => g.category === active)

  return (
    <>
      <style>{`
        .page-hero {
          background: linear-gradient(160deg, var(--deep), #2D0E00);
          padding: 140px 0 80px; text-align: center; position: relative; overflow: hidden;
        }
        .page-hero::before {
          content: ''; position: absolute; inset: 0;
          background: radial-gradient(ellipse at center, rgba(201,145,58,0.08) 0%, transparent 70%);
        }
        .page-hero-content { position: relative; z-index: 2; }
        .page-hero-label { color: var(--gold); font-size: 12px; letter-spacing: 4px; text-transform: uppercase; font-weight: 600; margin-bottom: 16px; }
        .page-hero h1 { font-size: clamp(2.2rem, 5vw, 3.5rem); color: var(--white); }
        .page-hero p { color: rgba(255,255,255,0.6); font-size: 1.1rem; max-width: 540px; margin: 16px auto 0; line-height: 1.7; }

        .filter-tabs {
          display: flex; flex-wrap: wrap; gap: 10px;
          margin: 48px 0 36px;
        }
        .filter-tab {
          padding: 9px 22px; border-radius: 50px;
          font-size: 14px; font-weight: 500; cursor: pointer;
          border: 1.5px solid var(--border); background: var(--white);
          color: var(--text-muted); transition: all 0.2s;
        }
        .filter-tab:hover, .filter-tab.active {
          background: var(--gold); border-color: var(--gold);
          color: var(--deep); font-weight: 600;
        }

        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        .gallery-card {
          border-radius: 20px; overflow: hidden;
          border: 1px solid var(--border);
          background: var(--white);
          transition: all 0.3s ease;
          cursor: pointer;
        }
        .gallery-card:hover { transform: translateY(-6px); box-shadow: var(--shadow); border-color: var(--gold); }
        .gallery-visual {
          height: 200px; display: flex; align-items: center; justify-content: center;
          font-size: 80px; position: relative; overflow: hidden;
        }
        .gallery-visual::after {
          content: ''; position: absolute; inset: 0;
          background: linear-gradient(to bottom, transparent 60%, rgba(0,0,0,0.06));
        }
        .gallery-info { padding: 20px 22px; }
        .gallery-cat {
          font-size: 11px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase;
          color: var(--gold); margin-bottom: 6px;
        }
        .gallery-title { font-family: var(--font-display); font-size: 1.05rem; color: var(--deep); margin-bottom: 6px; }
        .gallery-caption { font-size: 13px; color: var(--text-muted); line-height: 1.6; }

        @media (max-width: 760px) { .gallery-grid { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 480px) { .gallery-grid { grid-template-columns: 1fr; } }
      `}</style>

      <section className="page-hero">
        <div className="container page-hero-content">
          <div className="page-hero-label">Our Work</div>
          <h1>Gallery & Portfolio</h1>
          <p>A showcase of beautiful events we've brought to life across Srikakulam — each one unique, each one memorable.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-label">Our Events</div>
          <h2 className="section-title">Events We've Managed</h2>
          <div className="gold-divider" />

          <div className="filter-tabs">
            {categories.map(c => (
              <button key={c} className={`filter-tab${active === c ? ' active' : ''}`} onClick={() => setActive(c)}>
                {c}
              </button>
            ))}
          </div>

          <div className="gallery-grid">
            {filtered.map((item, i) => (
              <div key={i} className="gallery-card">
                <div className="gallery-visual" style={{ background: colors[i % colors.length] }}>
                  {item.emoji}
                </div>
                <div className="gallery-info">
                  <div className="gallery-cat">{item.category}</div>
                  <div className="gallery-title">{item.title}</div>
                  <div className="gallery-caption">{item.caption}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 60, background: 'var(--gold-pale)', borderRadius: 20, padding: '40px', textAlign: 'center', border: '1px solid var(--border)' }}>
            <div style={{ fontSize: 40, marginBottom: 16 }}>📸</div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', color: 'var(--deep)', marginBottom: 10 }}>More Photos Coming Soon</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>Follow us on Instagram and Facebook for the latest event photos and updates.</p>
          </div>
        </div>
      </section>
    </>
  )
}
