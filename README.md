# Hously CRM – Real Estate Management Platform

[![React](https://img.shields.io/badge/React-19.0-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.0-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![React Router](https://img.shields.io/badge/React_Router-v7-CA4245?logo=react-router&logoColor=white)](https://reactrouter.com/)
[![License](https://img.shields.io/badge/License-Proprietary-0F52BA)](https://hously.in/)

A modern, enterprise-grade Mini Real Estate CRM Web Application developed for **Hously Fintech Realty** ([hously.in](https://hously.in/)). Built to streamline client lead pipelines, luxury property inventory, follow-ups, scheduled site visits, and executive advisory workflows.

---

## 🏛️ Brand Identity & Design System

The application strictly adopts the corporate identity of **Hously Fintech Realty**:
- **Primary Brand Blue (`#0F52BA`)**: Anchors all primary actions, brand headers, and trusted navigation items.
- **Accent Yellow / Gold (`#F59E0B`)**: Used selectively for high-priority badges, key action callouts, and active indicators.
- **Dark Navy (`#0B192C`)**: Used for headings, typography, and contrast-first card titles.
- **Surface & Backgrounds (`#F8FAFC`, `#FFFFFF`)**: Subtle light-grey canvas ensuring maximum accessibility and clean data presentation.
- **Branded Emblem & Wordmark**: Official geometric crest featuring architectural silhouette + fintech apex.

All theme tokens are managed centrally in `src/styles/variables.css`.

---

## 🚀 Tech Stack

- **Framework**: React.js (JavaScript, Vite bundler)
- **Routing**: React Router DOM (v7)
- **Icons**: Lucide React
- **HTTP Client**: Axios (configured with simulated network latency and mock interceptors)
- **State Management**: React Context API (`AuthContext`, `CrmContext`)
- **Data Persistence**: HTML5 `localStorage` with resilient JSON serialization and rich seed data
- **Styling**: Modular CSS (`variables.css`, `global.css`, `layout.css`, `auth.css`)

---

## 📁 Scalable Directory Architecture

```text
src/
├── assets/                  # Brand graphics, icons and static assets
├── components/
│   ├── common/              # Reusable UI primitives (Button, Card, Badge, Modal, Input, etc.)
│   ├── layout/              # AppLayout, Sidebar (responsive drawer), Navbar (search & profile)
│   ├── dashboard/           # Dashboard KPI widgets & activity feeds
│   ├── properties/          # Property listing and detail components
│   ├── leads/               # Lead management components and tables
│   ├── followups/           # Follow-up scheduler and timeline items
│   └── siteVisits/          # Site visit booking and calendar components
├── pages/
│   ├── auth/                # LoginPage, RegisterPage, ForgotPasswordPage
│   ├── dashboard/           # DashboardPage (executive summary)
│   ├── properties/          # PropertiesPage & PropertyDetailsPage
│   ├── leads/               # LeadsPage & LeadDetailsPage
│   ├── followups/           # FollowupsPage
│   ├── siteVisits/          # SiteVisitsPage
│   ├── notifications/       # NotificationsPage
│   ├── settings/            # SettingsPage (profile & security)
│   └── NotFoundPage.jsx     # 404 Fallback page
├── context/                 # AuthContext & CrmContext
├── services/                # Centralized Axios API and mock services (CRUD + localStorage)
├── hooks/                   # Custom reusable React hooks
├── utils/                   # Storage helpers, validators, formatters, and seed data
├── styles/                  # Brand tokens, global styles, and layout system
├── App.jsx                  # Central routing tree
└── main.jsx                 # Application entry point
```

---

## 🚦 Getting Started

### 1. Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher

### 2. Installation
Clone the repository or navigate to the project directory, then run:

```bash
npm install
```

### 3. Launch Development Server
```bash
npm run dev
```
The server will start at `http://localhost:5173`.

### 4. Build for Production
```bash
npm run build
```

---

## 🧪 Modules & Page Routes

| Route | Page / Module | Status |
| :--- | :--- | :--- |
| `/login` | Executive Sign-in | ✅ Functional (Demo credentials pre-filled) |
| `/register` | Executive Registration | ✅ Functional |
| `/forgot-password` | Password Recovery | ✅ Functional |
| `/dashboard` | Executive Dashboard | ✅ Functional (KPIs, active leads, today's follow-ups) |
| `/properties` | Property Listings | ✅ Functional (Inventory grid, buy/rent tabs) |
| `/properties/:id` | Property Details | ✅ Functional (Spec cards, pricing, gallery) |
| `/leads` | Customer Leads | ✅ Functional (Status stages, priority badges, contact table) |
| `/leads/:id` | Lead Details | ✅ Functional (Client profile, tel/WhatsApp/mail actions) |
| `/follow-ups` | Follow-ups Schedule | ✅ Functional (Call/WhatsApp/Meeting tabs, mark complete) |
| `/site-visits` | Site Visits | ✅ Functional (Booking cards, inspection remarks) |
| `/notifications` | Alerts & Reminders | ✅ Functional (Unread badges, mark-read interaction) |
| `/settings` | Profile & Security | ✅ Functional (Profile update, password change) |

---

## 📦 Stage 1 Commit Instructions

Initialize git and commit the foundation:
```bash
git init
git add .
git commit -m "chore: initialize Hously CRM React application"
```
*(Push to GitHub will occur after repository configuration)*
