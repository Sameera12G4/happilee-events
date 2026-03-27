import { useState } from 'react'
import { Check, Phone, MessageCircle } from 'lucide-react'
import toast, { Toaster } from 'react-hot-toast'
import api from '../api'

const packages = [
  {
    stars: 1,
    name: 'Basic',
    tagline: 'Perfect for small and intimate events',
    color: 'var(--text-muted)',
    features: ['Creative Decoration', 'Basic Stage Setup', 'Event Coordination'],
    highlight: false,
  },
  {
    stars: 2,
    name: 'Growth',
    tagline: 'Perfect for medium sized celebrations',
    color: 'var(--gold)',
    features: ['Creative Decoration', 'Stage Setup', 'Event Coordination', 'Photography', 'Food Arrangement'],
    highlight: true,
  },
  {
    stars: 3,
    name: 'Pro',
    tagline: 'Perfect for large and premium events',
    color: 'var(--maroon)',
    features: ['Creative Decoration', 'Premium Stage Setup', 'Event Coordination', 'Photography', 'Food Arrangement', 'Videography', 'Live Music', 'Guest Management', 'MC / Host', 'Drone Photography'],
    highlight: false,
  },
]

export default function Packages() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', event_type: '', event_date: '', package: '', guests: '', message: '' })
  const [loading, setLoading] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await api.post('/api/booking', form)
      toast.success(res.data.message)
      setForm({ name: '', email: '', phone: '', event_type: '', event_date: '', package: '', guests: '', message: '' })
    } catch (err) {
      toast.error(err.response?.data?.error || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Toaster position="top-center" />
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

        .packages-grid {
          display: grid; grid-template-columns: repeat(3, 1fr);
          gap: 28px; margin-top: 48px; align-items: start;
        }
        .pkg-card {
          background: var(--white); border: 2px solid var(--border);
          border-radius: 20px; padding: 36px; position: relative;
          transition: all 0.3s;
        }
        .pkg-card:hover { transform: translateY(-4px); box-shadow: var(--shadow); }
        .pkg-card.highlight { border-color: var(--gold); }
        .pkg-badge {
          position: absolute; top: -14px; left: 50%; transform: translateX(-50%);
          background: linear-gradient(135deg, var(--gold), var(--gold-light));
          color: var(--deep); font-size: 11px; font-weight: 700; letter-spacing: 2px;
          text-transform: uppercase; padding: 5px 18px; border-radius: 50px;
          white-space: nowrap;
        }
        .pkg-stars { font-size: 24px; margin-bottom: 12px; }
        .pkg-name { font-family: var(--font-display); font-size: 1.8rem; color: var(--deep); }
        .pkg-tagline { font-size: 13px; color: var(--text-muted); margin: 6px 0 24px; }
        .pkg-features { list-style: none; }
        .pkg-feature {
          display: flex; align-items: center; gap: 10px;
          font-size: 14px; color: var(--text); padding: 8px 0;
          border-bottom: 1px solid var(--border);
        }
        .pkg-feature:last-child { border: none; }
        .pkg-feature svg { color: var(--gold); flex-shrink: 0; }
        .pkg-cta { margin-top: 28px; }
        .pkg-price { font-size: 13px; color: var(--text-muted); margin-top: 12px; text-align: center; }

        /* BOOKING FORM */
        .booking-section {
          background: var(--gold-pale); padding: 90px 0;
        }
        .booking-inner {
          display: grid; grid-template-columns: 1fr 1.5fr;
          gap: 60px; align-items: start;
        }
        .booking-info {}
        .booking-info h2 { font-size: 2rem; color: var(--deep); margin-bottom: 16px; }
        .booking-info p { color: var(--text-muted); line-height: 1.8; margin-bottom: 24px; }
        .booking-contact-links { display: flex; flex-direction: column; gap: 12px; }
        .booking-contact-link {
          display: flex; align-items: center; gap: 12px;
          background: var(--white); border: 1px solid var(--border);
          border-radius: 12px; padding: 14px 18px;
          font-size: 14px; font-weight: 500; color: var(--text);
          transition: all 0.2s;
        }
        .booking-contact-link:hover { border-color: var(--gold); color: var(--gold); }
        .booking-contact-link svg { color: var(--gold); }
        .booking-form-box {
          background: var(--white); border: 1px solid var(--border);
          border-radius: 20px; padding: 40px;
          box-shadow: var(--shadow);
        }
        .booking-form-title { font-family: var(--font-display); font-size: 1.5rem; color: var(--deep); margin-bottom: 28px; }

        @media (max-width: 900px) {
          .packages-grid { grid-template-columns: 1fr; }
          .booking-inner { grid-template-columns: 1fr; }
        }
      `}</style>

      <section className="page-hero">
        <div className="container page-hero-content">
          <div className="page-hero-label">Pricing</div>
          <h1>Our Packages</h1>
          <p>Affordable packages for every occasion — no compromise on quality, always within your budget.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-label">Choose Your Plan</div>
          <h2 className="section-title">Event Packages</h2>
          <div className="gold-divider" />
          <div className="packages-grid">
            {packages.map(pkg => (
              <div key={pkg.name} className={`pkg-card${pkg.highlight ? ' highlight' : ''}`}>
                {pkg.highlight && <div className="pkg-badge">Most Popular</div>}
                <div className="pkg-stars">{'⭐'.repeat(pkg.stars)}</div>
                <div className="pkg-name">{pkg.name} Package</div>
                <div className="pkg-tagline">{pkg.tagline}</div>
                <ul className="pkg-features">
                  {pkg.features.map(f => (
                    <li key={f} className="pkg-feature">
                      <Check size={16} /> {f}
                    </li>
                  ))}
                </ul>
                <div className="pkg-cta">
                  <a href="#book" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                    Book This Package
                  </a>
                  <div className="pkg-price">📞 Contact us for pricing</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOOKING FORM */}
      <section className="booking-section" id="book">
        <div className="container">
          <div className="booking-inner">
            <div className="booking-info">
              <div className="section-label">Book Now</div>
              <h2>Request a Free Consultation</h2>
              <div className="gold-divider" />
              <p>Fill in the form and our team will get in touch with you within 24 hours to discuss your event and provide a custom quote.</p>
              <div className="booking-contact-links">
                <a href="tel:+91XXXXXXXXXX" className="booking-contact-link">
                  <Phone size={18} /> Call Us: +91 XXXXX XXXXX
                </a>
                <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noreferrer" className="booking-contact-link">
                  <MessageCircle size={18} /> WhatsApp: +91 XXXXX XXXXX
                </a>
              </div>
            </div>

            <div className="booking-form-box">
              <div className="booking-form-title">🎊 Event Booking Request</div>
              <form onSubmit={handleSubmit}>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input name="name" value={form.name} onChange={handleChange} placeholder="Your full name" required />
                  </div>
                  <div className="form-group">
                    <label>Phone Number *</label>
                    <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" required />
                  </div>
                </div>
                <div className="form-group">
                  <label>Email Address *</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required />
                </div>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Event Type *</label>
                    <select name="event_type" value={form.event_type} onChange={handleChange} required>
                      <option value="">Select event type</option>
                      {['Wedding', 'Birthday Party', 'Corporate Event', 'Anniversary', 'Baby Shower', 'Cultural Event', 'College Festival', 'Engagement', 'Retirement Event', 'Product Launch', 'Other'].map(e => (
                        <option key={e} value={e}>{e}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Event Date *</label>
                    <input type="date" name="event_date" value={form.event_date} onChange={handleChange} required />
                  </div>
                </div>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Package *</label>
                    <select name="package" value={form.package} onChange={handleChange} required>
                      <option value="">Select package</option>
                      <option value="Basic">Basic Package ⭐</option>
                      <option value="Growth">Growth Package ⭐⭐</option>
                      <option value="Pro">Pro Package ⭐⭐⭐</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Expected Guests</label>
                    <input name="guests" value={form.guests} onChange={handleChange} placeholder="Approx. number of guests" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Additional Message</label>
                  <textarea name="message" value={form.message} onChange={handleChange} placeholder="Tell us more about your event, special requirements, venue details..." />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', fontSize: 16, padding: '16px' }} disabled={loading}>
                  {loading ? '⏳ Sending...' : '🎊 Submit Booking Request'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
