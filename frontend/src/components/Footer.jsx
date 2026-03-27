import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react'

export default function Footer() {
  return (
    <>
      <style>{`
        footer {
          background: var(--deep);
          color: rgba(255,255,255,0.7);
          padding: 70px 0 0;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1.5fr;
          gap: 48px;
          padding-bottom: 50px;
          border-bottom: 1px solid rgba(201,145,58,0.15);
        }
        .footer-brand .logo-name {
          font-family: var(--font-display);
          font-size: 1.6rem;
          font-weight: 700;
          color: var(--gold);
        }
        .footer-brand p {
          margin-top: 14px;
          font-size: 14px;
          line-height: 1.8;
          color: rgba(255,255,255,0.55);
          max-width: 280px;
        }
        .footer-tagline {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          margin-top: 16px;
          background: rgba(201,145,58,0.1);
          border: 1px solid rgba(201,145,58,0.2);
          border-radius: 50px;
          padding: 6px 14px;
          font-size: 12px;
          color: var(--gold-light);
          letter-spacing: 1px;
        }
        .footer-col h4 {
          font-family: var(--font-body);
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: var(--gold);
          margin-bottom: 20px;
        }
        .footer-col ul { list-style: none; }
        .footer-col ul li { margin-bottom: 10px; }
        .footer-col ul li a {
          font-size: 14px;
          color: rgba(255,255,255,0.6);
          transition: color 0.2s;
        }
        .footer-col ul li a:hover { color: var(--gold); }
        .footer-contact-item {
          display: flex; align-items: flex-start; gap: 10px;
          font-size: 14px; color: rgba(255,255,255,0.6);
          margin-bottom: 14px;
        }
        .footer-contact-item svg { color: var(--gold); flex-shrink: 0; margin-top: 2px; }
        .footer-contact-item a { color: rgba(255,255,255,0.6); }
        .footer-contact-item a:hover { color: var(--gold); }
        .footer-bottom {
          padding: 20px 0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 13px;
          color: rgba(255,255,255,0.35);
        }
        .footer-bottom-links { display: flex; gap: 20px; }
        .footer-bottom-links a { color: rgba(255,255,255,0.35); }
        .footer-bottom-links a:hover { color: var(--gold); }
        @media (max-width: 900px) {
          .footer-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 560px) {
          .footer-grid { grid-template-columns: 1fr; gap: 32px; }
          .footer-bottom { flex-direction: column; gap: 10px; text-align: center; }
        }
      `}</style>
      <footer>
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="logo-name">🎊 Happilee Events</div>
              <p>Srikakulam's most trusted events management company — making every moment truly unforgettable with creativity, love and care.</p>
              <div className="footer-tagline">🙏 Atithi Devo Bhava</div>
            </div>

            <div className="footer-col">
              <h4>Quick Links</h4>
              <ul>
                {[['/', 'Home'], ['/services', 'Services'], ['/packages', 'Packages'], ['/gallery', 'Gallery'], ['/about', 'About Us'], ['/contact', 'Contact']].map(([to, label]) => (
                  <li key={to}><Link to={to}>{label}</Link></li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h4>Services</h4>
              <ul>
                {['Weddings', 'Corporate Events', 'Birthday Parties', 'Anniversary', 'Baby Showers', 'College Festivals', 'Product Launches'].map(s => (
                  <li key={s}><Link to="/services">{s}</Link></li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h4>Contact</h4>
              <div className="footer-contact-item">
                <Phone size={15} />
                <a href="tel:+91XXXXXXXXXX">+91 XXXXX XXXXX</a>
              </div>
              <div className="footer-contact-item">
                <MessageCircle size={15} />
                <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noreferrer">WhatsApp Us</a>
              </div>
              <div className="footer-contact-item">
                <Mail size={15} />
                <a href="mailto:happileeevents@gmail.com">happileeevents@gmail.com</a>
              </div>
              <div className="footer-contact-item">
                <MapPin size={15} />
                <span>Srikakulam, Andhra Pradesh</span>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2024 Happilee Events. All rights reserved.</span>
            <div className="footer-bottom-links">
              <Link to="/admin">Admin</Link>
              <a href="#privacy">Privacy</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
