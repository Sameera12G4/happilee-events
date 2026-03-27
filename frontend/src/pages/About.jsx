const testimonials = [
  { name: 'Priya & Rahul', event: 'Wedding', text: 'Happilee Events made our wedding absolutely magical. Every decoration was perfect and the team was so professional. Highly recommended!' },
  { name: 'Suresh Kumar', event: 'Corporate Client', text: 'We hired Happilee Events for our corporate seminar and they handled everything perfectly. Very professional and affordable.' },
  { name: 'Lakshmi Devi', event: 'Birthday Party', text: "My daughter's birthday party was a dream come true. The decorations were creative and the team treated every guest like royalty." },
  { name: 'Venkat Rao', event: 'College Festival', text: 'Amazing team with fresh creative ideas. They managed our college festival with zero issues. Students loved it!' },
  { name: 'Anitha Reddy', event: 'Anniversary Celebration', text: 'The most affordable and professional events team in Srikakulam. They truly treat guests as gods. Will book again!' },
]

export default function About() {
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

        .about-grid {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 70px; align-items: center;
        }
        .about-visual {
          position: relative;
        }
        .about-big-card {
          background: linear-gradient(135deg, var(--deep), #2D0E00);
          border-radius: 24px; padding: 50px;
          text-align: center; color: var(--white);
          border: 1px solid rgba(201,145,58,0.2);
        }
        .about-emoji { font-size: 80px; display: block; margin-bottom: 20px; animation: float 4s ease-in-out infinite; }
        .about-tagline { font-family: var(--font-display); font-size: 1.5rem; color: var(--gold); }
        .about-sub { font-size: 14px; color: rgba(255,255,255,0.5); margin-top: 8px; }
        .about-stats-row {
          display: grid; grid-template-columns: repeat(3, 1fr);
          gap: 0; margin-top: 24px;
          border: 1px solid rgba(201,145,58,0.2); border-radius: 16px; overflow: hidden;
        }
        .about-stat {
          padding: 20px 12px; text-align: center;
          border-right: 1px solid rgba(201,145,58,0.15);
        }
        .about-stat:last-child { border: none; }
        .about-stat-val { font-family: var(--font-display); font-size: 1.8rem; font-weight: 900; color: var(--gold); }
        .about-stat-lbl { font-size: 11px; color: rgba(255,255,255,0.45); margin-top: 2px; }

        .about-content h2 { font-size: clamp(1.8rem, 3vw, 2.5rem); color: var(--deep); margin-bottom: 16px; }
        .about-content .gold-divider { margin: 16px 0 24px; }
        .about-content p { color: var(--text-muted); line-height: 1.9; font-size: 15px; margin-bottom: 16px; }

        .values-grid {
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 16px; margin-top: 28px;
        }
        .value-item {
          display: flex; align-items: flex-start; gap: 12px;
          background: var(--gold-pale); border: 1px solid var(--border);
          border-radius: 12px; padding: 16px;
        }
        .value-icon { font-size: 24px; flex-shrink: 0; }
        .value-title { font-weight: 600; font-size: 14px; color: var(--deep); }
        .value-desc { font-size: 12px; color: var(--text-muted); margin-top: 3px; line-height: 1.5; }

        .testimonials-section { background: var(--deep); }
        .testimonials-grid-2 {
          display: grid; grid-template-columns: repeat(3, 1fr);
          gap: 24px; margin-top: 48px;
        }
        .testimonial-card {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(201,145,58,0.15);
          border-radius: 16px; padding: 28px;
          transition: all 0.3s;
        }
        .testimonial-card:hover { background: rgba(201,145,58,0.07); border-color: rgba(201,145,58,0.3); }
        .t-stars { color: var(--gold); font-size: 15px; margin-bottom: 14px; }
        .t-text { font-size: 14px; color: rgba(255,255,255,0.6); line-height: 1.8; font-style: italic; margin-bottom: 18px; }
        .t-author { font-weight: 600; color: var(--white); font-size: 14px; }
        .t-event { font-size: 11px; color: var(--gold); letter-spacing: 1px; text-transform: uppercase; margin-top: 3px; }

        @media (max-width: 860px) {
          .about-grid { grid-template-columns: 1fr; }
          .testimonials-grid-2 { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 560px) {
          .testimonials-grid-2 { grid-template-columns: 1fr; }
          .values-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <section className="page-hero">
        <div className="container page-hero-content">
          <div className="page-hero-label">Our Story</div>
          <h1>About Happilee Events</h1>
          <p>A young and passionate team with creative thoughts and a deep love for celebrations.</p>
        </div>
      </section>

      {/* ABOUT CONTENT */}
      <section className="section">
        <div className="container">
          <div className="about-grid">
            <div className="about-visual">
              <div className="about-big-card">
                <span className="about-emoji">🎊</span>
                <div className="about-tagline">Happilee Events</div>
                <div className="about-sub">🙏 Atithi Devo Bhava</div>
                <div className="about-stats-row">
                  <div className="about-stat"><div className="about-stat-val">200+</div><div className="about-stat-lbl">Events</div></div>
                  <div className="about-stat"><div className="about-stat-val">5K+</div><div className="about-stat-lbl">Guests</div></div>
                  <div className="about-stat"><div className="about-stat-val">5★</div><div className="about-stat-lbl">Rating</div></div>
                </div>
              </div>
            </div>

            <div className="about-content">
              <div className="section-label">Who We Are</div>
              <h2>Srikakulam's Most Trusted Event Planners</h2>
              <div className="gold-divider" />
              <p>Happilee Events is Srikakulam's most trusted events management company. We started with one simple dream — to make every special moment truly unforgettable for every family in Srikakulam and beyond.</p>
              <p>We are a young and passionate team with creative thoughts and a deep love for celebrations. From intimate birthday parties to grand weddings — we handle every event with the same dedication, creativity and professionalism.</p>
              <p>At Happilee Events we believe in one simple philosophy — <strong>Atithi Devo Bhava</strong>. Every guest is treated as god. Every moment is treated as precious. Every event is treated as our own.</p>
              <p>Our goal is simple — <strong>you celebrate, we handle everything else.</strong></p>

              <div className="values-grid">
                {[
                  { icon: '💰', title: 'Affordable', desc: 'Premium quality at prices that fit every budget' },
                  { icon: '🎨', title: 'Creative', desc: 'Unique decorations tailored to your theme' },
                  { icon: '🙏', title: 'Respectful', desc: 'Every guest treated with warmth and care' },
                  { icon: '🔥', title: 'Passionate', desc: '100% dedication to every single event' },
                ].map(v => (
                  <div key={v.title} className="value-item">
                    <div className="value-icon">{v.icon}</div>
                    <div>
                      <div className="value-title">{v.title}</div>
                      <div className="value-desc">{v.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section testimonials-section">
        <div className="container">
          <div className="section-label" style={{ color: 'var(--gold)' }}>Happy Clients</div>
          <h2 className="section-title" style={{ color: 'var(--white)' }}>What Our Clients Say</h2>
          <div className="gold-divider" />
          <div className="testimonials-grid-2">
            {testimonials.map(t => (
              <div key={t.name} className="testimonial-card">
                <div className="t-stars">★★★★★</div>
                <p className="t-text">"{t.text}"</p>
                <div className="t-author">{t.name}</div>
                <div className="t-event">{t.event}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
