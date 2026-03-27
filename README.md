# 🎊 Happilee Events — Full Stack Website

Srikakulam's most trusted event management company website with Admin Panel, booking system, contact forms, and database.

---

## 📁 Project Structure

```
happilee/
├── frontend/     → React (Vite) — Deploy to Vercel
└── backend/      → Node.js + Express + SQLite — Deploy to Render
```

---

## 🚀 STEP-BY-STEP DEPLOYMENT GUIDE

### STEP 1 — Deploy Backend to Render

1. Push the `backend/` folder to a GitHub repository (or the whole project).
2. Go to [render.com](https://render.com) → Sign up/Login
3. Click **"New +"** → **"Web Service"**
4. Connect your GitHub repo → Select the **backend** folder (or set Root Directory to `backend`)
5. Set these settings:
   - **Name:** `happilee-backend`
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
   - **Environment:** Node
6. Add Environment Variable:
   - `JWT_SECRET` = any long random string (e.g. `happilee_prod_secret_xyz123abc`)
7. Click **"Create Web Service"**
8. Wait for deploy → Copy your backend URL (e.g. `https://happilee-backend.onrender.com`)

> 💡 Free Render plan spins down after inactivity — first request may be slow.

---

### STEP 2 — Deploy Frontend to Vercel

1. Push the `frontend/` folder to GitHub.
2. Go to [vercel.com](https://vercel.com) → Sign up/Login
3. Click **"Add New Project"** → Import your GitHub repo
4. Set **Root Directory** to `frontend`
5. Add Environment Variable:
   - **Key:** `VITE_API_URL`
   - **Value:** your Render backend URL (from Step 1), e.g. `https://happilee-backend.onrender.com`
6. Click **Deploy**
7. Your site is live! 🎉

---

## 🔐 Admin Panel Access

- **URL:** `https://your-vercel-url.vercel.app/admin`
- **Email:** `admin@happileeevents.com`
- **Password:** `Happilee@2024`

> ⚠️ Change the default password in `server.js` before going live!

---

## 🛠️ Local Development

### Backend
```bash
cd backend
npm install
cp .env.example .env
node server.js
# Runs on http://localhost:5000
```

### Frontend
```bash
cd frontend
npm install
# Create .env file:
echo "VITE_API_URL=http://localhost:5000" > .env
npm run dev
# Runs on http://localhost:5173
```

---

## ✅ Features Included

### Public Website
- 🏠 Home — Hero, Stats, Services Preview, Why Us, Testimonials, CTA
- 🎯 Services — All 10 services with detailed cards
- 📦 Packages — Basic / Growth / Pro with Booking Form
- 🖼️ Gallery — Filterable portfolio grid
- ℹ️ About — Story, Values, Full Testimonials
- 📞 Contact — Form, Click-to-Call, WhatsApp, Google Maps embed

### Mandatory Features
- ✅ WhatsApp Floating Button (bottom-right, animated)
- ✅ Click-to-Call Button (navbar + contact page)
- ✅ Contact Form (with backend storage)
- ✅ Google Maps Integration (Contact page)
- ✅ Services Section
- ✅ About Section
- ✅ Testimonials (Home + About pages)
- ✅ Gallery / Portfolio (filterable)
- ✅ Mobile + Desktop Responsive

### Advanced Features
- ✅ Admin Panel at `/admin`
- ✅ Secure Email + Password Login (JWT)
- ✅ All form submissions stored in SQLite database
- ✅ Admin can view all Contact Forms
- ✅ Admin can view all Event Bookings
- ✅ Admin can delete entries
- ✅ Dashboard with stats and recent activity
- ✅ Event Booking Form (Packages page) with package selection

---

## 🔧 Customization

### Replace phone numbers
Search for `+91XXXXXXXXXX` in all files and replace with the real number.

### Replace email
`happileeevents@gmail.com` is used throughout — replace as needed.

### Change admin password
In `backend/server.js`, change `Happilee@2024` to your chosen password.
Delete the `happilee.db` file and restart to regenerate with new credentials.

---

## 🧱 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite |
| Routing | React Router v6 |
| HTTP Client | Axios |
| Notifications | React Hot Toast |
| Icons | Lucide React |
| Backend | Node.js + Express |
| Database | SQLite (better-sqlite3) |
| Auth | JWT + bcryptjs |
| Frontend Deploy | Vercel |
| Backend Deploy | Render |
