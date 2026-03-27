import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Lock, Mail, Eye, EyeOff } from 'lucide-react'
import toast, { Toaster } from 'react-hot-toast'
import api from '../api'

export default function AdminLogin() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await api.post('/api/admin/login', form)
      localStorage.setItem('happilee_token', res.data.token)
      localStorage.setItem('happilee_admin_email', res.data.email)
      toast.success('Login successful!')
      setTimeout(() => navigate('/admin/dashboard'), 500)
    } catch (err) {
      toast.error(err.response?.data?.error || 'Login failed. Check credentials.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Toaster position="top-center" />
      <style>{`
        .admin-login-page {
          min-height: 100vh;
          background: linear-gradient(160deg, var(--deep) 0%, #2D0E00 60%, #1A0A00 100%);
          display: flex; align-items: center; justify-content: center;
          padding: 24px;
          position: relative; overflow: hidden;
        }
        .admin-login-page::before {
          content: '';
          position: absolute; inset: 0;
          background:
            radial-gradient(ellipse at 20% 50%, rgba(201,145,58,0.07) 0%, transparent 60%),
            radial-gradient(ellipse at 80% 20%, rgba(107,26,42,0.1) 0%, transparent 50%);
        }
        .login-box {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(201,145,58,0.2);
          border-radius: 24px; padding: 48px 44px;
          width: 100%; max-width: 440px;
          backdrop-filter: blur(16px);
          position: relative; z-index: 2;
          box-shadow: 0 24px 80px rgba(0,0,0,0.4);
        }
        .login-header { text-align: center; margin-bottom: 36px; }
        .login-logo {
          width: 64px; height: 64px; border-radius: 50%;
          background: linear-gradient(135deg, var(--gold), var(--gold-light));
          display: flex; align-items: center; justify-content: center;
          font-family: var(--font-display); font-size: 28px; font-weight: 900;
          color: var(--deep); margin: 0 auto 16px;
        }
        .login-title { font-family: var(--font-display); font-size: 1.7rem; color: var(--white); }
        .login-sub { font-size: 13px; color: rgba(255,255,255,0.45); margin-top: 6px; }
        .login-form-group { margin-bottom: 20px; }
        .login-label { display: block; font-size: 12px; font-weight: 600; color: rgba(255,255,255,0.6); margin-bottom: 8px; letter-spacing: 0.5px; }
        .login-input-wrap { position: relative; }
        .login-input-icon { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); color: rgba(255,255,255,0.3); }
        .login-input {
          width: 100%; padding: 13px 16px 13px 42px;
          background: rgba(255,255,255,0.06);
          border: 1.5px solid rgba(201,145,58,0.2);
          border-radius: 12px;
          font-family: var(--font-body); font-size: 15px;
          color: var(--white); outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .login-input::placeholder { color: rgba(255,255,255,0.25); }
        .login-input:focus { border-color: var(--gold); box-shadow: 0 0 0 3px rgba(201,145,58,0.1); }
        .pass-toggle {
          position: absolute; right: 14px; top: 50%; transform: translateY(-50%);
          background: none; border: none; cursor: pointer; color: rgba(255,255,255,0.35);
          padding: 0;
        }
        .login-btn {
          width: 100%; padding: 15px;
          background: linear-gradient(135deg, var(--gold), var(--gold-light));
          color: var(--deep); font-family: var(--font-body);
          font-size: 15px; font-weight: 700; border: none;
          border-radius: 12px; cursor: pointer; margin-top: 8px;
          transition: all 0.3s; letter-spacing: 0.5px;
        }
        .login-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(201,145,58,0.4); }
        .login-btn:disabled { opacity: 0.6; cursor: not-allowed; }
        .login-hint {
          margin-top: 28px; padding: 16px;
          background: rgba(201,145,58,0.07); border: 1px solid rgba(201,145,58,0.15);
          border-radius: 12px; font-size: 13px; color: rgba(255,255,255,0.45);
          text-align: center; line-height: 1.7;
        }
        .login-hint strong { color: var(--gold-light); }
        .back-link {
          display: block; text-align: center; margin-top: 20px;
          font-size: 13px; color: rgba(255,255,255,0.35);
          transition: color 0.2s;
        }
        .back-link:hover { color: var(--gold); }
      `}</style>

      <div className="admin-login-page">
        <div className="login-box">
          <div className="login-header">
            <div className="login-logo">H</div>
            <div className="login-title">Admin Panel</div>
            <div className="login-sub">Happilee Events Management</div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="login-form-group">
              <label className="login-label">Email Address</label>
              <div className="login-input-wrap">
                <Mail size={16} className="login-input-icon" />
                <input
                  className="login-input"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="admin@happileeevents.com"
                  required
                />
              </div>
            </div>

            <div className="login-form-group">
              <label className="login-label">Password</label>
              <div className="login-input-wrap">
                <Lock size={16} className="login-input-icon" />
                <input
                  className="login-input"
                  type={showPass ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="••••••••••"
                  required
                />
                <button type="button" className="pass-toggle" onClick={() => setShowPass(s => !s)}>
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? '⏳ Logging in...' : '🔐 Login to Admin Panel'}
            </button>
          </form>

          <div className="login-hint">
            Default credentials:<br />
            <strong>admin@happileeevents.com</strong><br />
            <strong>Happilee@2024</strong><br />
            <small style={{ opacity: 0.7 }}>Change these in production!</small>
          </div>

          <a href="/" className="back-link">← Back to Website</a>
        </div>
      </div>
    </>
  )
}
