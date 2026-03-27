import { useState } from 'react'
import { Phone, Mail, MapPin, MessageCircle, Clock } from 'lucide-react'
import toast, { Toaster } from 'react-hot-toast'
import api from '../api'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', event_type: '', message: '' })
  const [loading, setLoading] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await api.post('/api/contact', form)
      toast.success(res.data.message)
      setForm({ name: '', email: '', phone: '', event_type: '', message: '' })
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

        .contact-layout {
          display: grid; grid-template-columns: 1fr 1.4fr;
          gap: 60px; align-items: start;
        }
        .contact-info {}

        .contact-quick-actions {
          display: flex; flex-direction: column; gap: 14px; margin-bottom: 40px;
        }
        .quick-action {
          display: flex; align-items: center; gap: 16px;
          padding: 18px 22px; border-radius: 16px;
          border: 1.5px solid var(--border); background: var(--white);
          transition: all 0.25s; text-decoration: none;
        }
        .quick-action:hover { border-color: var(--gold); transform: translateX(4px); box-shadow: var(--shadow); }
        .qa-icon {
          width: 44px; height: 44px; border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .qa-label { font-size: 12px; color: var(--text-muted); }
        .qa-value { font-size: 15px; font-weight: 600; color: var(--deep); margin-top: 2px; }

        .contact-details-box {
          background: var(--deep); border-radius: 20px; padding: 32px;
          border: 1px solid rgba(201,145,58,0.2);
        }
        .contact-details-box h3 { font-family: var(--font-display); font-size: 1.2rem; color: var(--gold); margin-bottom: 20px; }
        .detail-row {
          display: flex; align-items: flex-start; gap: 12px;
          color: rgba(255,255,255,0.65); font-size: 14px;
          margin-bottom: 16px; line-height: 1.6;
        }
        .detail-row svg { color: var(--gold); flex-shrink: 0; margin-top: 1px; }

        .contact-form-box {
          background: var(--white); border: 1px solid var(--border);
          border-radius: 20px; padding: 44px;
          box-shadow: var(--shadow);
        }
        .contact-form-title { font-family: var(--font-display); font-size: 1.6rem; color: var(--deep); margin-bottom: 8px; }
        .contact-form-sub { font-size: 14px; color: var(--text-muted); margin-bottom: 32px; }

        /* Google Maps */
        .map-section { background: var(--gold-pale); padding: 80px 0; }
        .map-box {
          border-radius: 20px; overflow: hidden;
          border: 1px solid var(--border);
          box-shadow: var(--shadow);
          margin-top: 40px;
          height: 400px;
        }
        .map-box iframe { width: 100%; height: 100%; border: none; }

        @media (max-width: 860px) {
          .contact-layout { grid-template-columns: 1fr; }
        }
      `}</style>

      <section className="page-hero">
        <div className="container page-hero-content">
          <div className="page-hero-label">Get In Touch</div>
          <h1>Contact Happilee Events</h1>
          <p>Ready to make your event unforgettable? Get in touch with us today — we are happy to help you plan your perfect celebration.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-layout">
            <div className="contact-info">
              <div className="section-label">Reach Us</div>
              <h2 className="section-title" style={{ fontSize: '1.8rem' }}>Let's Plan Your Event Together</h2>
              <div className="gold-divider" />

              <div className="contact-quick-actions">
                <a href="tel:+91XXXXXXXXXX" className="quick-action">
                  <div className="qa-icon" style={{ background: 'rgba(201,145,58,0.1)' }}>
                    <Phone size={20} color="var(--gold)" />
                  </div>
                  <div>
                    <div className="qa-label">Call Us Directly</div>
                    <div className="qa-value">+91 XXXXX XXXXX</div>
                  </div>
                </a>
                <a href="https://wa.me/91XXXXXXXXXX?text=Hello%20Happilee%20Events!" target="_blank" rel="noreferrer" className="quick-action">
                  <div className="qa-icon" style={{ background: 'rgba(37,211,102,0.1)' }}>
                    <MessageCircle size={20} color="#25D366" />
                  </div>
                  <div>
                    <div className="qa-label">Chat on WhatsApp</div>
                    <div className="qa-value">+91 XXXXX XXXXX</div>
                  </div>
                </a>
                <a href="mailto:happileeevents@gmail.com" className="quick-action">
                  <div className="qa-icon" style={{ background: 'rgba(201,145,58,0.1)' }}>
                    <Mail size={20} color="var(--gold)" />
                  </div>
                  <div>
                    <div className="qa-label">Email Us</div>
                    <div className="qa-value">happileeevents@gmail.com</div>
                  </div>
                </a>
              </div>

              <div className="contact-details-box">
                <h3>📍 Find Us</h3>
                <div className="detail-row">
                  <MapPin size={16} />
                  <span>Srikakulam, Andhra Pradesh, India</span>
                </div>
                <div className="detail-row">
                  <Clock size={16} />
                  <span>Monday – Sunday: 9:00 AM – 8:00 PM</span>
                </div>
                <div className="detail-row">
                  <Phone size={16} />
                  <span>Available on call and WhatsApp 24/7 for urgent queries</span>
                </div>
              </div>
            </div>

            <div className="contact-form-box">
              <div className="contact-form-title">🎊 Send Us a Message</div>
              <div className="contact-form-sub">We'll get back to you within 24 hours!</div>
              <form onSubmit={handleSubmit}>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Your Name *</label>
                    <input name="name" value={form.name} onChange={handleChange} placeholder="Full name" required />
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
                <div className="form-group">
                  <label>Event Type</label>
                  <select name="event_type" value={form.event_type} onChange={handleChange}>
                    <option value="">Select event type (optional)</option>
                    {['Wedding', 'Birthday Party', 'Corporate Event', 'Anniversary', 'Baby Shower', 'Cultural Event', 'College Festival', 'Engagement', 'Retirement Event', 'Product Launch', 'Other'].map(e => (
                      <option key={e} value={e}>{e}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Message *</label>
                  <textarea name="message" value={form.message} onChange={handleChange} placeholder="Tell us about your event, date, expected guests, or any specific requirements..." required />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', fontSize: 16, padding: '16px' }} disabled={loading}>
                  {loading ? '⏳ Sending...' : '📨 Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* GOOGLE MAPS */}
      <section className="map-section">
        <div className="container">
          <div className="section-label">Our Location</div>
          <h2 className="section-title">Find Us in Srikakulam</h2>
          <div className="gold-divider" />
          <div className="map-box">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60990.82804989745!2d83.86513!3d18.29751!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a3c4a5b1d5ec861%3A0x8b0e9b7a8e7e3c9!2sSrikakulam%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Srikakulam Location"
            />
          </div>
        </div>
      </section>
    </>
  )
}
