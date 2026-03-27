import { Link } from 'react-router-dom'
import { Phone, MessageCircle, ChevronRight, Star, Award, Users, Heart } from 'lucide-react'

const services = [
  { icon: '🎊', title: 'Weddings', desc: 'Dream weddings crafted with love — from decor to catering, we handle it all.' },
  { icon: '💼', title: 'Corporate Events', desc: 'Professional conferences, seminars and team events handled perfectly.' },
  { icon: '🎂', title: 'Birthday Parties', desc: 'Creative themes, stunning decor and memories that last a lifetime.' },
  { icon: '💑', title: 'Anniversary', desc: 'Celebrate your journey with the beautiful celebrations you deserve.' },
  { icon: '👶', title: 'Baby Showers', desc: 'Make your little one\'s first celebration truly magical and beautiful.' },
  { icon: '🎓', title: 'College Festivals', desc: 'Perfect student vibes with zero-disturbance professional management.' },
]

const testimonials = [
  { name: 'Priya & Rahul', event: 'Wedding', text: 'Happilee Events made our wedding absolutely magical. Every decoration was perfect and the team was so professional.' },
  { name: 'Suresh Kumar', event: 'Corporate Event', text: 'We hired Happilee Events for our corporate seminar and they handled everything perfectly. Very professional and affordable.' },
  { name: 'Lakshmi Devi', event: 'Birthday Party', text: 'My daughter\'s birthday was a dream come true. Creative decorations and the team treated every guest like royalty.' },
]

const stats = [
  { icon: Award, value: '200+', label: 'Events Done' },
  { icon: Users, value: '5000+', label: 'Happy Guests' },
  { icon: Star, value: '5.0', label: 'Star Rating' },
  { icon: Heart, value: '100%', label: 'Satisfaction' },
]

export default function Home() {
  return (
    <>
      <style>{`
        /* HERO */
        .hero {
          min-height: 100vh;
          background: linear-gradient(160deg, var(--deep) 0%, #2D0E00 50%, #1A0A00 100%);
          display: flex; align-items: center;
          position: relative; overflow: hidden;
          padding-top: 90px;
        }
        .hero::before {
          content: '';
          position: absolute; inset: 0;
          background: 
            radial-gradient(ellipse at 20% 50%, rgba(201,145,58,0.08) 0%, transparent 60%),
            radial-gradient(ellipse at 80% 20%, rgba(107,26,42,0.12) 0%, transparent 50%);
        }
        .hero-pattern {
          position: absolute; inset: 0; opacity: 0.04;
          background-image: 
            repeating-linear-gradient(45deg, var(--gold) 0, var(--gold) 1px, transparent 0, transparent 50%);
          background-size: 30px 30px;
        }
        .hero-inner {
          position: relative; z-index: 2;
          display: grid; grid-template-columns: 1fr 1fr;
          gap: 60px; align-items: center;
          padding: 60px 0;
        }
        .hero-badge {
          display: inline-flex; align-items: center; gap: 8px;
          background: rgba(201,145,58,0.12);
          border: 1px solid rgba(201,145,58,0.3);
          border-radius: 50px; padding: 8px 18px;
          font-size: 13px; color: var(--gold-light);
          letter-spacing: 1px; margin-bottom: 24px;
          animation: fadeUp 0.6s ease both;
        }
        .hero-title {
          font-size: clamp(2.5rem, 5vw, 4rem);
          color: var(--white); line-height: 1.1;
          animation: fadeUp 0.6s 0.1s ease both;
        }
        .hero-title span { color: var(--gold); display: block; }
        .hero-sub {
          margin-top: 20px; font-size: 1.1rem;
          color: rgba(255,255,255,0.6); line-height: 1.8;
          max-width: 480px;
          animation: fadeUp 0.6s 0.2s ease both;
        }
        .hero-cta {
          display: flex; flex-wrap: wrap; gap: 14px; margin-top: 36px;
          animation: fadeUp 0.6s 0.3s ease both;
        }
        .hero-visual {
          position: relative;
          animation: fadeUp 0.6s 0.2s ease both;
        }
        .hero-card-main {
          background: linear-gradient(135deg, rgba(201,145,58,0.15), rgba(201,145,58,0.05));
          border: 1px solid rgba(201,145,58,0.25);
          border-radius: 20px; padding: 40px;
          backdrop-filter: blur(10px);
          text-align: center;
        }
        .hero-emoji { font-size: 80px; animation: float 3s ease-in-out infinite; display: block; margin-bottom: 20px; }
        .hero-card-title {
          font-family: var(--font-display); font-size: 1.5rem; color: var(--gold);
        }
        .hero-card-sub { font-size: 14px; color: rgba(255,255,255,0.5); margin-top: 8px; }
        .hero-tags {
          display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; margin-top: 20px;
        }
        .hero-tag {
          background: rgba(201,145,58,0.1); border: 1px solid rgba(201,145,58,0.2);
          border-radius: 50px; padding: 5px 14px; font-size: 12px; color: var(--gold-light);
        }
        .floating-badge-1, .floating-badge-2 {
          position: absolute;
          background: var(--white); border-radius: 16px; padding: 12px 18px;
          display: flex; align-items: center; gap: 10px;
          box-shadow: 0 8px 30px rgba(0,0,0,0.15);
          font-size: 13px; font-weight: 600; color: var(--text);
          animation: float 4s ease-in-out infinite;
        }
        .floating-badge-1 { top: -20px; left: -30px; animation-delay: 0.5s; }
        .floating-badge-2 { bottom: -20px; right: -20px; animation-delay: 1s; }

        /* STATS */
        .stats-bar {
          background: var(--deep);
          padding: 40px 0;
        }
        .stats-grid {
          display: grid; grid-template-columns: repeat(4, 1fr);
          gap: 0;
        }
        .stat-item {
          text-align: center; padding: 20px;
          border-right: 1px solid rgba(201,145,58,0.15);
        }
        .stat-item:last-child { border: none; }
        .stat-value { font-family: var(--font-display); font-size: 2.5rem; font-weight: 900; color: var(--gold); }
        .stat-label { font-size: 13px; color: rgba(255,255,255,0.5); margin-top: 4px; }

        /* SERVICES PREVIEW */
        .services-grid {
          display: grid; grid-template-columns: repeat(3, 1fr);
          gap: 24px; margin-top: 48px;
        }
        .service-card {
          background: var(--white);
          border: 1px solid var(--border);
          border-radius: 16px; padding: 32px 28px;
          transition: all 0.3s ease;
          cursor: pointer;
        }
        .service-card:hover {
          transform: translateY(-6px);
          border-color: var(--gold);
          box-shadow: var(--shadow);
        }
        .service-icon { font-size: 40px; margin-bottom: 16px; }
        .service-title { font-family: var(--font-display); font-size: 1.2rem; color: var(--deep); margin-bottom: 8px; }
        .service-desc { font-size: 14px; color: var(--text-muted); line-height: 1.7; }

        /* WHY US */
        .why-section { background: var(--deep); }
        .why-grid {
          display: grid; grid-template-columns: repeat(3, 1fr);
          gap: 32px; margin-top: 48px;
        }
        .why-card {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(201,145,58,0.15);
          border-radius: 16px; padding: 32px;
          transition: all 0.3s;
        }
        .why-card:hover { background: rgba(201,145,58,0.07); border-color: rgba(201,145,58,0.35); }
        .why-icon { font-size: 36px; margin-bottom: 16px; }
        .why-title { font-family: var(--font-display); font-size: 1.15rem; color: var(--gold); margin-bottom: 10px; }
        .why-desc { font-size: 14px; color: rgba(255,255,255,0.55); line-height: 1.7; }

        /* TESTIMONIALS */
        .testimonials-grid {
          display: grid; grid-template-columns: repeat(3, 1fr);
          gap: 28px; margin-top: 48px;
        }
        .testimonial-card {
          background: var(--white);
          border: 1px solid var(--border);
          border-radius: 16px; padding: 32px;
        }
        .testimonial-stars { display: flex; gap: 3px; margin-bottom: 16px; }
        .star { color: var(--gold); font-size: 16px; }
        .testimonial-text { font-size: 15px; color: var(--text-muted); line-height: 1.8; font-style: italic; margin-bottom: 20px; }
        .testimonial-author { font-weight: 600; color: var(--deep); font-size: 14px; }
        .testimonial-event { font-size: 12px; color: var(--gold); letter-spacing: 1px; text-transform: uppercase; margin-top: 2px; }

        /* CTA SECTION */
        .cta-section {
          background: linear-gradient(135deg, var(--maroon) 0%, #4A0A15 100%);
          padding: 80px 0; text-align: center; position: relative; overflow: hidden;
        }
        .cta-section::before {
          content: '🎊';
          position: absolute; font-size: 300px; opacity: 0.04;
          top: 50%; left: 50%; transform: translate(-50%, -50%);
        }
        .cta-title {
          font-family: var(--font-display); font-size: clamp(1.8rem, 4vw, 2.8rem);
          color: var(--white); margin-bottom: 16px;
        }
        .cta-sub { color: rgba(255,255,255,0.65); font-size: 1.1rem; margin-bottom: 36px; }
        .cta-buttons { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; }

        @media (max-width: 900px) {
          .hero-inner { grid-template-columns: 1fr; text-align: center; }
          .hero-visual { display: none; }
          .hero-sub { max-width: 100%; margin: 20px auto 0; }
          .hero-cta { justify-content: center; }
          .stats-grid { grid-template-columns: repeat(2, 1fr); }
          .stat-item:nth-child(2) { border-right: none; }
          .services-grid, .why-grid, .testimonials-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 560px) {
          .services-grid, .why-grid, .testimonials-grid { grid-template-columns: 1fr; }
          .stats-grid { grid-template-columns: repeat(2, 1fr); }
        }
      `}</style>

      {/* HERO */}
      <section className="hero">
        <div className="hero-pattern" />
        <div className="container">
          <div className="hero-inner">
            <div>
              <div className="hero-badge">✨ Srikakulam's Most Trusted Event Planners</div>
              <h1 className="hero-title">
                Making Every Moment
                <span>Truly Memorable</span>
              </h1>
              <p className="hero-sub">
                Affordable • Creative Decorations • Guests Are Gods. From intimate gatherings to grand weddings — we handle everything with love, creativity and passion.
              </p>
              <div className="hero-cta">
                <Link to="/contact" className="btn btn-primary">
                  Book Your Event <ChevronRight size={18} />
                </Link>
                <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noreferrer" className="btn btn-outline" style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.3)' }}>
                  <MessageCircle size={18} /> WhatsApp Us
                </a>
              </div>
            </div>

            <div className="hero-visual">
              <div className="floating-badge-1">
                ⭐ 5.0 Rating · 200+ Events
              </div>
              <div className="hero-card-main">
                <span className="hero-emoji">🎊</span>
                <div className="hero-card-title">Happilee Events</div>
                <div className="hero-card-sub">🙏 Atithi Devo Bhava</div>
                <div className="hero-tags">
                  {['Weddings', 'Birthday', 'Corporate', 'Baby Shower', 'Cultural'].map(t => (
                    <span key={t} className="hero-tag">{t}</span>
                  ))}
                </div>
              </div>
              <div className="floating-badge-2">
                📍 Srikakulam, AP
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <div className="stats-bar">
        <div className="container">
          <div className="stats-grid">
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="stat-item">
                <div className="stat-value">{value}</div>
                <div className="stat-label">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SERVICES PREVIEW */}
      <section className="section">
        <div className="container">
          <div className="section-label">What We Do</div>
          <h2 className="section-title">Our Event Services</h2>
          <div className="gold-divider" />
          <p className="section-subtitle">From intimate gatherings to grand celebrations — we bring your vision to life with creativity and care.</p>
          <div className="services-grid">
            {services.map(s => (
              <div key={s.title} className="service-card">
                <div className="service-icon">{s.icon}</div>
                <div className="service-title">{s.title}</div>
                <div className="service-desc">{s.desc}</div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 40, textAlign: 'center' }}>
            <Link to="/services" className="btn btn-outline">View All Services <ChevronRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section why-section">
        <div className="container">
          <div className="section-label" style={{ color: 'var(--gold)' }}>Why Happilee</div>
          <h2 className="section-title" style={{ color: 'var(--white)' }}>Why Choose Us?</h2>
          <div className="gold-divider" />
          <div className="why-grid">
            {[
              { icon: '💰', title: 'Affordable', desc: 'Premium event experiences at prices that fit every budget — zero compromise on quality.' },
              { icon: '👔', title: 'Professional Team', desc: 'Our experienced team handles every detail professionally so you can relax and enjoy.' },
              { icon: '🙏', title: 'Guests Are Gods', desc: 'We treat every guest as god — with warmth, respect and care from arrival to departure.' },
              { icon: '🎨', title: 'Creative Decorations', desc: 'Every decoration is uniquely designed to match your theme — visually stunning and memorable.' },
              { icon: '🔥', title: 'Young & Passionate', desc: 'Fresh creative ideas and 100% passion to every event — we go above and beyond.' },
              { icon: '🌟', title: 'Trusted in Srikakulam', desc: '200+ successful events managed across Srikakulam with glowing testimonials.' },
            ].map(w => (
              <div key={w.title} className="why-card">
                <div className="why-icon">{w.icon}</div>
                <div className="why-title">{w.title}</div>
                <div className="why-desc">{w.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section">
        <div className="container">
          <div className="section-label">Happy Clients</div>
          <h2 className="section-title">What Our Clients Say</h2>
          <div className="gold-divider" />
          <div className="testimonials-grid">
            {testimonials.map(t => (
              <div key={t.name} className="testimonial-card">
                <div className="testimonial-stars">
                  {[...Array(5)].map((_, i) => <span key={i} className="star">★</span>)}
                </div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">{t.name}</div>
                <div className="testimonial-event">{t.event}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <p className="section-label" style={{ color: 'rgba(255,255,255,0.5)', marginBottom: 12 }}>Ready to Celebrate?</p>
          <h2 className="cta-title">Events are made to make memories —<br/>we make your memories even more beautiful.</h2>
          <p className="cta-sub">Contact us today for a free consultation!</p>
          <div className="cta-buttons">
            <Link to="/contact" className="btn btn-primary">Get Free Consultation</Link>
            <a href="tel:+91XXXXXXXXXX" className="btn btn-outline" style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.4)' }}>
              <Phone size={16} /> Call Us Now
            </a>
            <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noreferrer" className="btn" style={{ background: '#25D366', color: '#fff' }}>
              <MessageCircle size={16} /> WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
