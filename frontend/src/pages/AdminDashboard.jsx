import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { LogOut, Users, Calendar, Home, Trash2, RefreshCw, Mail, Phone, Clock, Package } from 'lucide-react'
import toast, { Toaster } from 'react-hot-toast'
import api from '../api'

export default function AdminDashboard() {
  const [tab, setTab] = useState('overview')
  const [stats, setStats] = useState({ contacts: 0, bookings: 0, recent: [] })
  const [contacts, setContacts] = useState([])
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const adminEmail = localStorage.getItem('happilee_admin_email') || 'Admin'

  useEffect(() => {
    const token = localStorage.getItem('happilee_token')
    if (!token) { navigate('/admin'); return }
    api.get('/api/admin/verify')
      .then(() => loadAll())
      .catch(() => { localStorage.removeItem('happilee_token'); navigate('/admin') })
  }, [])

  const loadAll = async () => {
    setLoading(true)
    try {
      const [s, c, b] = await Promise.all([
        api.get('/api/admin/stats'),
        api.get('/api/admin/contacts'),
        api.get('/api/admin/bookings'),
      ])
      setStats(s.data)
      setContacts(c.data)
      setBookings(b.data)
    } catch (e) {
      toast.error('Failed to load data')
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    localStorage.removeItem('happilee_token')
    localStorage.removeItem('happilee_admin_email')
    navigate('/admin')
  }

  const deleteContact = async (id) => {
    if (!confirm('Delete this contact submission?')) return
    await api.delete(`/api/admin/contacts/${id}`)
    setContacts(c => c.filter(x => x.id !== id))
    toast.success('Deleted')
  }

  const deleteBooking = async (id) => {
    if (!confirm('Delete this booking?')) return
    await api.delete(`/api/admin/bookings/${id}`)
    setBookings(b => b.filter(x => x.id !== id))
    toast.success('Deleted')
  }

  const fmt = dt => new Date(dt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })

  return (
    <>
      <Toaster position="top-right" />
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #F4F6FA !important; }
        .admin-layout { display: flex; min-height: 100vh; font-family: var(--font-body); }

        /* SIDEBAR */
        .admin-sidebar {
          width: 260px; flex-shrink: 0;
          background: var(--deep);
          display: flex; flex-direction: column;
          position: fixed; left: 0; top: 0; bottom: 0; z-index: 100;
        }
        .sidebar-logo {
          padding: 28px 24px 20px;
          border-bottom: 1px solid rgba(201,145,58,0.15);
        }
        .sidebar-logo-name { font-family: var(--font-display); font-size: 1.2rem; color: var(--gold); }
        .sidebar-logo-tag { font-size: 11px; color: rgba(255,255,255,0.35); letter-spacing: 2px; margin-top: 2px; }
        .sidebar-nav { flex: 1; padding: 20px 12px; }
        .sidebar-label { font-size: 10px; letter-spacing: 3px; text-transform: uppercase; color: rgba(255,255,255,0.25); padding: 0 12px; margin: 8px 0 6px; }
        .sidebar-btn {
          display: flex; align-items: center; gap: 12px;
          width: 100%; padding: 12px 16px; border-radius: 12px;
          border: none; background: none; cursor: pointer;
          font-family: var(--font-body); font-size: 14px; font-weight: 500;
          color: rgba(255,255,255,0.6); transition: all 0.2s; text-align: left;
          margin-bottom: 4px;
        }
        .sidebar-btn:hover { background: rgba(255,255,255,0.06); color: var(--white); }
        .sidebar-btn.active { background: rgba(201,145,58,0.15); color: var(--gold); }
        .sidebar-btn svg { flex-shrink: 0; }
        .sidebar-badge {
          margin-left: auto; background: var(--gold);
          color: var(--deep); font-size: 11px; font-weight: 700;
          padding: 2px 8px; border-radius: 50px;
        }
        .sidebar-footer {
          padding: 16px 12px;
          border-top: 1px solid rgba(201,145,58,0.1);
        }
        .sidebar-user { padding: 12px 16px; font-size: 12px; color: rgba(255,255,255,0.4); margin-bottom: 8px; }
        .sidebar-user strong { display: block; color: rgba(255,255,255,0.7); font-size: 13px; }
        .logout-btn {
          display: flex; align-items: center; gap: 10px;
          width: 100%; padding: 12px 16px; border-radius: 12px;
          border: 1px solid rgba(255,255,255,0.08); background: none;
          cursor: pointer; font-family: var(--font-body); font-size: 13px;
          color: rgba(255,255,255,0.5); transition: all 0.2s;
        }
        .logout-btn:hover { background: rgba(255,50,50,0.1); color: #ff6b6b; border-color: rgba(255,50,50,0.2); }

        /* MAIN */
        .admin-main { margin-left: 260px; flex: 1; padding: 32px; background: #F4F6FA; min-height: 100vh; }
        .admin-topbar {
          display: flex; align-items: center; justify-content: space-between;
          margin-bottom: 32px;
        }
        .admin-page-title { font-family: var(--font-display); font-size: 1.8rem; color: var(--deep); }
        .admin-page-sub { font-size: 13px; color: var(--text-muted); margin-top: 4px; }
        .refresh-btn {
          display: flex; align-items: center; gap: 8px;
          padding: 10px 18px; border-radius: 10px;
          border: 1.5px solid var(--border); background: var(--white);
          font-family: var(--font-body); font-size: 13px; font-weight: 500;
          color: var(--text); cursor: pointer; transition: all 0.2s;
        }
        .refresh-btn:hover { border-color: var(--gold); color: var(--gold); }

        /* STAT CARDS */
        .stats-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-bottom: 32px; }
        .stat-card {
          background: var(--white); border-radius: 16px; padding: 24px;
          border: 1px solid var(--border);
          display: flex; align-items: center; gap: 16px;
        }
        .stat-card-icon {
          width: 52px; height: 52px; border-radius: 14px;
          display: flex; align-items: center; justify-content: center; flex-shrink: 0;
        }
        .stat-card-val { font-family: var(--font-display); font-size: 2rem; font-weight: 900; color: var(--deep); }
        .stat-card-lbl { font-size: 13px; color: var(--text-muted); margin-top: 2px; }

        /* TABLE */
        .data-card { background: var(--white); border-radius: 20px; border: 1px solid var(--border); overflow: hidden; margin-bottom: 28px; }
        .data-card-header { padding: 22px 28px; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; }
        .data-card-title { font-family: var(--font-display); font-size: 1.2rem; color: var(--deep); }
        .data-count { font-size: 13px; color: var(--text-muted); }
        .data-table { width: 100%; border-collapse: collapse; }
        .data-table th {
          background: #F8F9FB; padding: 12px 20px; text-align: left;
          font-size: 11px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase;
          color: var(--text-muted); border-bottom: 1px solid var(--border);
        }
        .data-table td { padding: 16px 20px; border-bottom: 1px solid #F0F2F5; font-size: 14px; color: var(--text); vertical-align: middle; }
        .data-table tr:last-child td { border: none; }
        .data-table tr:hover td { background: #FAFBFE; }
        .td-name { font-weight: 600; color: var(--deep); }
        .td-tag {
          display: inline-block; padding: 3px 10px; border-radius: 50px;
          font-size: 11px; font-weight: 600;
        }
        .tag-green { background: #E8F8EF; color: #1A8A4A; }
        .tag-gold { background: rgba(201,145,58,0.12); color: var(--gold); }
        .tag-blue { background: #EEF3FF; color: #3B5BDB; }
        .delete-btn {
          background: none; border: none; cursor: pointer; padding: 6px;
          color: #CCC; border-radius: 8px; transition: all 0.2s;
        }
        .delete-btn:hover { background: #FEE2E2; color: #DC2626; }

        .empty-state { padding: 60px; text-align: center; color: var(--text-muted); }
        .empty-state .emoji { font-size: 40px; margin-bottom: 12px; }
        .empty-state p { font-size: 14px; }

        .recent-list { padding: 0 4px; }
        .recent-item {
          display: flex; align-items: center; gap: 14px;
          padding: 14px 24px; border-bottom: 1px solid #F0F2F5;
        }
        .recent-item:last-child { border: none; }
        .recent-icon {
          width: 36px; height: 36px; border-radius: 10px;
          display: flex; align-items: center; justify-content: center; flex-shrink: 0;
        }
        .recent-name { font-size: 14px; font-weight: 600; color: var(--deep); }
        .recent-email { font-size: 12px; color: var(--text-muted); }
        .recent-time { margin-left: auto; font-size: 12px; color: var(--text-muted); white-space: nowrap; }

        /* MOBILE SIDEBAR */
        @media (max-width: 900px) {
          .admin-sidebar { display: none; }
          .admin-main { margin-left: 0; padding: 20px; }
          .stats-row { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 560px) {
          .stats-row { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="admin-layout">
        {/* SIDEBAR */}
        <aside className="admin-sidebar">
          <div className="sidebar-logo">
            <div className="sidebar-logo-name">🎊 Happilee Events</div>
            <div className="sidebar-logo-tag">ADMIN PANEL</div>
          </div>

          <nav className="sidebar-nav">
            <div className="sidebar-label">Navigation</div>
            {[
              { id: 'overview', icon: Home, label: 'Overview' },
              { id: 'contacts', icon: Mail, label: 'Contact Forms', count: stats.contacts },
              { id: 'bookings', icon: Calendar, label: 'Bookings', count: stats.bookings },
            ].map(({ id, icon: Icon, label, count }) => (
              <button key={id} className={`sidebar-btn${tab === id ? ' active' : ''}`} onClick={() => setTab(id)}>
                <Icon size={18} /> {label}
                {count !== undefined && <span className="sidebar-badge">{count}</span>}
              </button>
            ))}

            <div className="sidebar-label" style={{ marginTop: 20 }}>Website</div>
            <a href="/" target="_blank" rel="noreferrer" className="sidebar-btn" style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%', padding: '12px 16px', borderRadius: 12, color: 'rgba(255,255,255,0.6)', fontSize: 14, fontWeight: 500, textDecoration: 'none' }}>
              <Home size={18} /> View Website
            </a>
          </nav>

          <div className="sidebar-footer">
            <div className="sidebar-user">
              Logged in as<strong>{adminEmail}</strong>
            </div>
            <button className="logout-btn" onClick={logout}>
              <LogOut size={16} /> Logout
            </button>
          </div>
        </aside>

        {/* MAIN */}
        <main className="admin-main">
          <div className="admin-topbar">
            <div>
              <div className="admin-page-title">
                {tab === 'overview' && 'Dashboard Overview'}
                {tab === 'contacts' && 'Contact Submissions'}
                {tab === 'bookings' && 'Event Bookings'}
              </div>
              <div className="admin-page-sub">
                {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </div>
            </div>
            <button className="refresh-btn" onClick={loadAll}>
              <RefreshCw size={14} /> Refresh
            </button>
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: 80, color: 'var(--text-muted)' }}>
              <div style={{ fontSize: 40, marginBottom: 16 }}>⏳</div>
              <p>Loading data...</p>
            </div>
          ) : (
            <>
              {/* OVERVIEW */}
              {tab === 'overview' && (
                <>
                  <div className="stats-row">
                    <div className="stat-card">
                      <div className="stat-card-icon" style={{ background: 'rgba(201,145,58,0.1)' }}>
                        <Mail size={22} color="var(--gold)" />
                      </div>
                      <div>
                        <div className="stat-card-val">{stats.contacts}</div>
                        <div className="stat-card-lbl">Contact Forms</div>
                      </div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-card-icon" style={{ background: 'rgba(107,26,42,0.1)' }}>
                        <Calendar size={22} color="var(--maroon)" />
                      </div>
                      <div>
                        <div className="stat-card-val">{stats.bookings}</div>
                        <div className="stat-card-lbl">Event Bookings</div>
                      </div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-card-icon" style={{ background: 'rgba(37,211,102,0.1)' }}>
                        <Users size={22} color="#1A8A4A" />
                      </div>
                      <div>
                        <div className="stat-card-val">{stats.contacts + stats.bookings}</div>
                        <div className="stat-card-lbl">Total Enquiries</div>
                      </div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-card-icon" style={{ background: '#EEF3FF' }}>
                        <Package size={22} color="#3B5BDB" />
                      </div>
                      <div>
                        <div className="stat-card-val">3</div>
                        <div className="stat-card-lbl">Active Packages</div>
                      </div>
                    </div>
                  </div>

                  <div className="data-card">
                    <div className="data-card-header">
                      <div className="data-card-title">Recent Activity</div>
                      <div className="data-count">{stats.recent?.length || 0} latest entries</div>
                    </div>
                    <div className="recent-list">
                      {stats.recent?.length === 0 && (
                        <div className="empty-state"><div className="emoji">📭</div><p>No recent activity yet.</p></div>
                      )}
                      {stats.recent?.map((item, i) => (
                        <div key={i} className="recent-item">
                          <div className="recent-icon" style={{ background: item.type === 'booking' ? 'rgba(107,26,42,0.1)' : 'rgba(201,145,58,0.1)' }}>
                            {item.type === 'booking' ? <Calendar size={16} color="var(--maroon)" /> : <Mail size={16} color="var(--gold)" />}
                          </div>
                          <div>
                            <div className="recent-name">{item.name}</div>
                            <div className="recent-email">{item.email} · <span className="td-tag tag-gold">{item.type}</span></div>
                          </div>
                          <div className="recent-time">{fmt(item.created_at)}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {/* CONTACTS */}
              {tab === 'contacts' && (
                <div className="data-card">
                  <div className="data-card-header">
                    <div className="data-card-title">Contact Form Submissions</div>
                    <div className="data-count">{contacts.length} total</div>
                  </div>
                  {contacts.length === 0 ? (
                    <div className="empty-state"><div className="emoji">📭</div><p>No contact submissions yet.</p></div>
                  ) : (
                    <div style={{ overflowX: 'auto' }}>
                      <table className="data-table">
                        <thead>
                          <tr>
                            <th>#</th>
                            <th>Name</th>
                            <th>Phone</th>
                            <th>Email</th>
                            <th>Event Type</th>
                            <th>Message</th>
                            <th>Received</th>
                            <th></th>
                          </tr>
                        </thead>
                        <tbody>
                          {contacts.map((c, i) => (
                            <tr key={c.id}>
                              <td style={{ color: 'var(--text-muted)', fontSize: 12 }}>{i + 1}</td>
                              <td className="td-name">{c.name}</td>
                              <td>
                                <a href={`tel:${c.phone}`} style={{ color: 'var(--gold)', fontWeight: 600 }}>{c.phone}</a>
                              </td>
                              <td style={{ fontSize: 13, color: 'var(--text-muted)' }}>{c.email}</td>
                              <td>{c.event_type ? <span className="td-tag tag-gold">{c.event_type}</span> : '—'}</td>
                              <td style={{ maxWidth: 200, fontSize: 13, color: 'var(--text-muted)' }}>
                                {c.message ? (c.message.length > 60 ? c.message.slice(0, 60) + '...' : c.message) : '—'}
                              </td>
                              <td style={{ fontSize: 12, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>{fmt(c.created_at)}</td>
                              <td>
                                <button className="delete-btn" onClick={() => deleteContact(c.id)} title="Delete">
                                  <Trash2 size={15} />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              {/* BOOKINGS */}
              {tab === 'bookings' && (
                <div className="data-card">
                  <div className="data-card-header">
                    <div className="data-card-title">Event Booking Requests</div>
                    <div className="data-count">{bookings.length} total</div>
                  </div>
                  {bookings.length === 0 ? (
                    <div className="empty-state"><div className="emoji">📅</div><p>No booking requests yet.</p></div>
                  ) : (
                    <div style={{ overflowX: 'auto' }}>
                      <table className="data-table">
                        <thead>
                          <tr>
                            <th>#</th>
                            <th>Name</th>
                            <th>Phone</th>
                            <th>Event Type</th>
                            <th>Event Date</th>
                            <th>Package</th>
                            <th>Guests</th>
                            <th>Message</th>
                            <th>Received</th>
                            <th></th>
                          </tr>
                        </thead>
                        <tbody>
                          {bookings.map((b, i) => (
                            <tr key={b.id}>
                              <td style={{ color: 'var(--text-muted)', fontSize: 12 }}>{i + 1}</td>
                              <td className="td-name">{b.name}</td>
                              <td>
                                <a href={`tel:${b.phone}`} style={{ color: 'var(--gold)', fontWeight: 600 }}>{b.phone}</a>
                              </td>
                              <td><span className="td-tag tag-gold">{b.event_type}</span></td>
                              <td style={{ fontWeight: 600, color: 'var(--maroon)' }}>
                                {new Date(b.event_date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                              </td>
                              <td><span className="td-tag tag-blue">{b.package}</span></td>
                              <td>{b.guests || '—'}</td>
                              <td style={{ maxWidth: 180, fontSize: 13, color: 'var(--text-muted)' }}>
                                {b.message ? (b.message.length > 50 ? b.message.slice(0, 50) + '...' : b.message) : '—'}
                              </td>
                              <td style={{ fontSize: 12, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>{fmt(b.created_at)}</td>
                              <td>
                                <button className="delete-btn" onClick={() => deleteBooking(b.id)} title="Delete">
                                  <Trash2 size={15} />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </>
  )
}
