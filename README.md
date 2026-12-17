<div align="center">

<img src="frontend/public/logo.png" alt="Expenza Logo" width="84" height="84" />

# Expenza

### Track Smarter. Spend Better. Build Wealth.

A full-stack personal finance management platform featuring a dark navy & deep purple glassmorphism UI, OTP-secured authentication, real-time expense & budget tracking, smooth analytics, and AI-powered financial insights.

<p>
  <a href="https://expenza-frontend.netlify.app">
    <img src="https://img.shields.io/badge/Live%20App-Netlify-6366f1?style=for-the-badge&logo=netlify&logoColor=white" alt="Live Frontend on Netlify" />
  </a>
  <a href="https://expenza-backend.vercel.app/health">
    <img src="https://img.shields.io/badge/API%20Health-Vercel-8b5cf6?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Backend on Vercel" />
  </a>
  <a href="https://github.com/aadityahub-2025/Expenza">
    <img src="https://img.shields.io/badge/Source%20Code-GitHub-10b981?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Repository" />
  </a>
  <a href="./LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-a855f7?style=for-the-badge" alt="MIT License" />
  </a>
</p>

<p>
  <img src="https://img.shields.io/badge/React-19.1-6366f1?style=flat-square&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-7.1-8b5cf6?style=flat-square&logo=vite&logoColor=white" alt="Vite 7" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-3.4-6366f1?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Express-5.2-10b981?style=flat-square&logo=express&logoColor=white" alt="Express 5" />
  <img src="https://img.shields.io/badge/MongoDB-Mongoose%209.8-10b981?style=flat-square&logo=mongodb&logoColor=white" alt="MongoDB & Mongoose" />
  <img src="https://img.shields.io/badge/Auth-JWT%20%2B%20Email%20OTP-ec4899?style=flat-square" alt="JWT and Email OTP Auth" />
</p>

<br />

<img src="frontend/public/og-cover.png" alt="Expenza Visual Banner" width="820" />

</div>

---

## Table of Contents

- [Live Deployments](#-live-deployments)
- [About Expenza](#-about-expenza)
- [Key Features](#-key-features)
- [Visual Assets & Previews](#-visual-assets--previews)
- [Technology Stack](#-technology-stack)
- [System Architecture](#-system-architecture)
- [Database Schema](#-database-schema)
- [Project Folder Structure](#-project-folder-structure)
- [Installation & Local Setup](#-installation--local-setup)
- [Environment Variables](#-environment-variables)
- [API Documentation](#-api-documentation)
- [Authentication & OTP Workflow](#-authentication--otp-workflow)
- [Testing, Linting & Production Build](#-testing-linting--production-build)
- [Security Implementation](#-security-implementation)
- [Deployment Guide (Netlify & Vercel)](#-deployment-guide-netlify--vercel)
- [Known Limitations](#-known-limitations)
- [Future Improvements](#-future-improvements)
- [License & Acknowledgements](#-license--acknowledgements)

---

## 🌐 Live Deployments

| Service | Platform | URL | Status / Purpose |
|---|---|---|---|
| **Frontend Web App** | Netlify | [https://expenza-frontend.netlify.app](https://expenza-frontend.netlify.app) | React + Vite SPA (`_redirects` enabled) |
| **Backend REST API** | Vercel | [https://expenza-backend.vercel.app](https://expenza-backend.vercel.app) | Express 5 serverless API (`vercel.json`) |
| **API Health Check** | Vercel | [https://expenza-backend.vercel.app/health](https://expenza-backend.vercel.app/health) | Returns `{"status":"ok"}` |
| **Source Repository** | GitHub | [https://github.com/aadityahub-2025/Expenza](https://github.com/aadityahub-2025/Expenza) | `main` production branch |

---

## 💡 About Expenza

**Expenza** is a modern full-stack personal finance management application engineered for clarity, security, and everyday speed. Built with a **React 19 + Vite** frontend and a serverless-ready **Express 5 + MongoDB Atlas** backend, Expenza replaces scattered spreadsheets with a cohesive **dark navy & deep purple glassmorphism workspace**.

Users register and sign in using **backend-generated 6-digit email OTPs** delivered via Nodemailer, manage user-scoped transactions and monthly category budgets, inspect cash-flow curves and category breakdowns, and get instant **50/30/20 AI Insights**, **3-month rolling expense forecasts**, and conversational finance summaries via the built-in **AI ChatBot**.

---

## ✨ Key Features

- **Dark Glassmorphism Fintech UI:** Atmospheric navy/purple backdrop, frosted translucent sidebar and cards, glowing KPI highlights, smooth Framer Motion transitions (with `useReducedMotion` support), and a light-mode toggle.
- **OTP-Verified Authentication:** Registration and login require a server-issued 6-digit OTP sent via Nodemailer SMTP, backed by JWT (`7d`) authorization and bcryptjs password hashing.
- **Glowing Financial Dashboard:** Four real-time KPI cards (*Total Balance*, *Total Expenses*, *Total Income*, *Total Savings*), a smooth dual-curve *Income vs Expenses* area chart (3/6/12-month selector), *Spending by Category* donut chart, *Recent Transactions*, *AI Insight* card, and *This Month's Budget* tracker.
- **Full Expense CRUD & Search:** Create, edit, and delete expenses with local `YYYY-MM-DD` date handling, positive finite amount validation, category filtering, and global `Ctrl K` quick search across transactions and budgets.
- **Current-Month Budget Planner:** Set or clear (`0`) monthly spending limits across categories (`Food`, `Shopping`, `Travel`, `Bills`, `Entertainment`, `Transport`, `Others`), track live progress bars, and view over-budget alerts in the top notification popover.
- **Interactive Analytics:** Switch between `Monthly`, `Yearly`, and `Category` tabs for weekly bars, annual monthly breakdowns, category shares, and 6-month cash-flow curves.
- **AI Insights & Expense Predictions:**
  - **AI Insights:** Evaluates current-month spending against the **50/30/20 rule** (Needs / Wants / Savings) and active category budget limits.
  - **Predictions:** Computes next-month expense forecasts from the average of the latest 3 monthly history points and classifies spending as `Rising`, `Falling`, or `Stable`.
- **Finance ChatBot Assistant:** Queries live user context (income, monthly expenses, savings, top category, and budgets) through `POST /api/chat`.
- **Preferences:** Persistent Dark/Light theme and multi-currency formatting (`INR ₹`, `USD $`, `EUR €`, `GBP £`).

---

## 🖼️ Visual Assets & Previews

> **Note:** Live browser-captured UI screenshots of the deployed app are not yet stored in this repository. Below are the actual visual brand and illustration assets included in the repository.

| Asset | Preview | Usage in App |
|---|---|---|
| **Hero Cover** | <img src="frontend/public/og-cover.png" alt="Expenza Open Graph Cover" width="320" /> | Open Graph social preview & brand banner |
| **Auth Hero** | <img src="frontend/src/assets/images/login-hero.png" alt="Expenza Login Illustration" width="220" /> | Login page glassmorphism hero panel |
| **Prediction Banner** | <img src="frontend/src/assets/images/prediction-banner.png" alt="Expenza Prediction Illustration" width="220" /> | Predictions page & Landing benefits visual |
| **AI Assistant Avatar** | <img src="frontend/src/assets/images/chatbot-avatar.png" alt="Expenza AI Assistant Avatar" width="120" /> | Dashboard AI Insight card & ChatBot launcher |

---

## 🛠️ Technology Stack

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| **React** | `^19.1.1` | Component UI & context state management |
| **Vite** | `^7.1.3` | Fast development server & production bundler |
| **React Router DOM** | `^7.18.1` | Client-side routing & protected routes |
| **Tailwind CSS** | `^3.4.17` | Utility styling, dark class theming, glassmorphism |
| **Framer Motion** | `^12.23.12` | Subtle transitions & reduced-motion support |
| **Recharts** | `^3.1.2` | Area, Donut/Pie, Bar, and Line financial charts |
| **React Hot Toast** | `^2.5.2` | Glassmorphic toast notifications |
| **React Icons / CountUp** | `^5.5.0` / `^6.5.3` | Fintech icons & animated KPI counters |
| **Fontsource Poppins** | `^5.3.1` | Self-hosted Poppins typography |

### Backend & Infrastructure
| Technology | Version | Purpose |
|---|---|---|
| **Node.js & Express** | `^5.2.1` | REST API routing & middleware pipeline |
| **MongoDB & Mongoose** | `^9.8.0` | Cloud NoSQL persistence & schema validation |
| **JSON Web Token** | `^9.0.3` | Stateless `7d` bearer token authentication |
| **bcryptjs** | `^3.0.3` | Salted password hashing |
| **Nodemailer** | `^10.6.6` | Transactional OTP email delivery via SMTP |
| **express-rate-limit** | `^8.7.6` | Auth endpoint rate limiting (`100 req / 15m`) |
| **Netlify & Vercel** | — | Static SPA hosting & serverless API runtime |

---

## 🏗️ System Architecture

```mermaid
flowchart LR
    U["User Browser (Desktop / Mobile)"] -->|"HTTPS / SPA Routes"| N["Netlify CDN (frontend/dist + _redirects)"]
    N -->|"REST API + Bearer JWT (VITE_API_URL)"| V["Vercel Serverless (backend/server.js)"]
    V -->|"CORS + Trust Proxy + /api Connect Guard"| M["MongoDB Atlas (expenza DB)"]
    V -->|"SMTP (STARTTLS 587 / TLS 465)"| S["Nodemailer SMTP Provider"]
    S -->|"6-Digit Verification OTP"| U
```

---

## 🗄️ Database Schema

All application data is user-scoped and stored in MongoDB using Mongoose models under `backend/models/`:

```mermaid
erDiagram
    USER ||--o{ EXPENSE : owns
    USER ||--o{ BUDGET : sets
    USER {
        ObjectId _id PK
        String name
        String email UK
        String password
        Number monthly_income
    }
    OTP {
        ObjectId _id PK
        String email
        String purpose
        String otpHash
        Date expiresAt
        Number attempts
        Date lastSentAt
    }
    EXPENSE {
        ObjectId _id PK
        ObjectId user_id FK
        String title
        String category
        Number amount
        String date
    }
    BUDGET {
        ObjectId _id PK
        ObjectId user_id FK
        String category
        Number amount
    }
```

| Model | Collection | Key Indexes & Rules |
|---|---|---|
| `User` | `users` | Unique `email`; `monthly_income` defaults to `0`; JSON transform maps `_id` → `id` |
| `Otp` | `otps` | Unique compound index `{ email: 1, purpose: 1 }`; TTL index `{ expiresAt: 1 }` (`expireAfterSeconds: 0`); stores SHA-256 `otpHash` |
| `Expense` | `expenses` | Scoped by `user_id`; `date` stored as `YYYY-MM-DD` string; JSON transform maps `_id` → `id` |
| `Budget` | `budgets` | Unique compound index `{ user_id: 1, category: 1 }`; upserted per category |

---

## 📁 Project Folder Structure

<details>
<summary><strong>Click to expand complete tracked repository structure</strong></summary>

```text
Expenza/
├── .gitignore
├── LICENSE
├── README.md
├── TESTING.md
├── backend/
│   ├── .env.example
│   ├── config.js                  # Loads & sanitizes env configuration
│   ├── database.js                # URI normalization, serverless caching & reconnect
│   ├── middleware/
│   │   └── authMiddleware.js      # Bearer JWT verification
│   ├── models/
│   │   ├── Budget.js
│   │   ├── Expense.js
│   │   ├── Otp.js
│   │   └── User.js
│   ├── routes/
│   │   ├── auth.js                # OTP send/verify, JWT issue, /me, /profile
│   │   ├── budgets.js             # User-scoped category budget GET/POST
│   │   ├── chat.js                # Context-aware finance ChatBot endpoint
│   │   └── expenses.js            # User-scoped expense CRUD
│   ├── tests/
│   │   └── backend.test.js        # Node test runner suite (mocked DB & SMTP)
│   ├── utils/
│   │   └── safeLog.js             # Env sanitization & secret-redacted error logging
│   ├── package.json
│   ├── server.js                  # Express 5 app, CORS, /health & Vercel export
│   └── vercel.json
└── frontend/
    ├── .env.example
    ├── eslint.config.js
    ├── index.html
    ├── package.json
    ├── postcss.config.js
    ├── tailwind.config.js
    ├── vercel.json
    ├── vite.config.js
    ├── public/
    │   ├── _redirects             # Netlify SPA fallback (/* /index.html 200)
    │   ├── favicon.ico
    │   ├── logo.png
    │   └── og-cover.png
    └── src/
        ├── App.jsx                # Lazy-loaded routes & ProtectedRoute
        ├── index.css              # Glassmorphism utilities & aurora gradients
        ├── main.jsx
        ├── assets/images/         # App illustrations & icons
        ├── components/
        │   ├── AddExpenseModal.jsx
        │   ├── AreaChartComponent.jsx
        │   ├── BarChartComponent.jsx
        │   ├── CategoryIcon.jsx
        │   ├── ChatBot.jsx
        │   ├── ExpenseTable.jsx
        │   ├── FloatingButton.jsx
        │   ├── Illustration.jsx
        │   ├── LineChartComponent.jsx
        │   ├── Loader.jsx
        │   ├── PieChartComponent.jsx
        │   ├── Sidebar.jsx
        │   ├── SummaryCard.jsx
        │   ├── TopNavbar.jsx
        │   ├── dashboard/
        │   │   ├── AIInsightCard.jsx
        │   │   ├── AnalyticsCard.jsx
        │   │   ├── BudgetOverview.jsx
        │   │   ├── DashboardHeader.jsx
        │   │   ├── QuickActions.jsx
        │   │   ├── RecentTransactions.jsx
        │   │   └── SummaryGrid.jsx
        │   └── landing/
        │       ├── BenefitsSection.jsx
        │       ├── DashboardPreview.jsx
        │       ├── FeaturesSection.jsx
        │       ├── FinalCTA.jsx
        │       ├── HeroSection.jsx
        │       ├── HowItWorks.jsx
        │       ├── LandingFooter.jsx
        │       ├── LandingNavbar.jsx
        │       ├── ProductShowcase.jsx
        │       └── ValueSection.jsx
        ├── context/
        │   ├── AuthContext.jsx
        │   ├── ExpenseContext.jsx
        │   └── ThemeContext.jsx
        ├── layouts/
        │   └── MainLayout.jsx
        ├── pages/
        │   ├── AIInsights.jsx
        │   ├── Analytics.jsx
        │   ├── BudgetPlanner.jsx
        │   ├── Dashboard.jsx
        │   ├── LandingPage.jsx
        │   ├── Login.jsx
        │   ├── Predictions.jsx
        │   ├── Profile.jsx
        │   ├── Register.jsx
        │   ├── Settings.jsx
        │   └── Transactions.jsx
        └── utils/
            ├── categories.js
            ├── colors.js
            ├── date.js
            └── formatCurrency.js
```

</details>

---

## 🚀 Installation & Local Setup

### Prerequisites
- **Node.js** 20 or newer & **npm**
- **MongoDB Atlas** cluster (or local MongoDB instance)
- **SMTP credentials** (e.g., Gmail account with a Google App Password)

### 1. Clone & Install Dependencies

```bash
git clone https://github.com/aadityahub-2025/Expenza.git
cd Expenza

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Configure Environment Files

Copy the example templates and fill in your own credentials:

```bash
# Linux / macOS
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

```bat
:: Windows Command Prompt
copy backend\.env.example backend\.env
copy frontend\.env.example frontend\.env
```

### 3. Run Locally

Start the backend API (`http://localhost:5000`) and frontend dev server (`http://localhost:5173`) in separate terminals:

```bash
# Terminal 1 — Backend
cd backend
npm run dev
```

```bash
# Terminal 2 — Frontend
cd frontend
npm run dev
```

Verify the local health endpoint at `http://localhost:5000/health` (`{"status":"ok"}`).

---

## 🔐 Environment Variables

> **Never commit `.env` files or real credentials.** Both `.env` and `.env.*` are excluded in `.gitignore`.

### Backend (`backend/.env`) — from `backend/.env.example`

| Variable | Required | Description |
|---|---|---|
| `PORT` | No | Local API port (defaults to `5000`) |
| `JWT_SECRET` | **Yes** | Strong random secret for signing `7d` JWTs (app throws on startup if missing) |
| `MONGO_URI` | **Yes** | MongoDB connection string (`mongodb+srv://...`) |
| `CLIENT_URL` | **Yes** | Allowed frontend origin(s), comma-separated if multiple |
| `ADMIN_EMAIL` | No | Optional recipient for OTP activity alert emails |
| `SMTP_HOST` | **Yes** | SMTP server hostname (e.g., `smtp.gmail.com`) |
| `SMTP_PORT` | **Yes** | SMTP port (`587` for STARTTLS, `465` for TLS) |
| `SMTP_USER` | **Yes** | SMTP account username |
| `SMTP_PASS` | **Yes** | SMTP password or app password |
| `SMTP_FROM` | No | Sender address (defaults to `SMTP_USER`) |

### Frontend (`frontend/.env`) — from `frontend/.env.example`

| Variable | Required | Description |
|---|---|---|
| `VITE_API_URL` | **Yes** | Backend base URL (e.g., `http://localhost:5000` locally or `https://expenza-backend.vercel.app` in production) |

---

## 📡 API Documentation

All `/api/*` routes establish a MongoDB connection via `connectDB()` middleware before processing requests. Protected endpoints require `Authorization: Bearer <token>`.

| Method | Endpoint | Auth | Request / Purpose |
|---|---|---|---|
| `GET` | `/` | Public | Returns `"Expenza API is running..."` |
| `GET` | `/health` | Public | Health check returning `{"status":"ok"}` |
| `POST` | `/api/auth/send-otp` | Public | Sends a 6-digit `register` or `login` OTP (`name`, `email`, optional `password`, `purpose`) |
| `POST` | `/api/auth/verify-register` | Public | Verifies OTP, creates user, returns `{ token, user }` (`201`) |
| `POST` | `/api/auth/verify-login` | Public | Verifies password + OTP, returns `{ token, user }` (`200`) |
| `POST` | `/api/auth/register`, `/api/auth/login` | Public | Intentionally disabled (`404` — enforces OTP workflow) |
| `GET` | `/api/auth/me` | JWT | Returns authenticated user profile (without `password`) |
| `PUT` | `/api/auth/profile` | JWT | Updates `monthly_income` (`>= 0` finite number) |
| `GET` | `/api/expenses` | JWT | Lists authenticated user's expenses sorted by `date` descending |
| `POST` | `/api/expenses` | JWT | Creates an expense (`title`, `category`, `amount > 0`, `YYYY-MM-DD` `date`) |
| `PUT` | `/api/expenses/:id` | JWT | Updates an owned expense by ObjectId |
| `DELETE` | `/api/expenses/:id` | JWT | Deletes an owned expense by ObjectId |
| `GET` | `/api/budgets` | JWT | Returns `{ [category]: amount }` budget map for the user |
| `POST` | `/api/budgets` | JWT | Upserts a category budget (`category`, `amount >= 0`) |
| `POST` | `/api/chat` | JWT | Returns context-aware financial guidance for `{ message }` |

---

## 🔑 Authentication & OTP Workflow

```mermaid
sequenceDiagram
    participant C as Client (React)
    participant A as Express API (/api/auth)
    participant D as MongoDB (Otp & User)
    participant M as Nodemailer SMTP

    C->>A: POST /send-otp (purpose: register | login)
    A->>D: Check User existence / verify password (login)
    A->>D: Check 30s cooldown & store SHA-256(OTP) + 5m TTL
    A->>M: Send 6-digit OTP email (STARTTLS 587 / TLS 465)
    M-->>C: User receives 6-digit OTP
    C->>A: POST /verify-register or /verify-login (with OTP)
    A->>D: Validate expiry, max 5 attempts & hash match, then delete OTP
    A-->>C: Issue 7-day JWT + sanitized User object
```

- **Secure OTP Generation:** Uses `crypto.randomInt(100000, 1000000)` on the backend (no browser-generated OTPs or EmailJS).
- **Hashed Storage & TTL:** Only a SHA-256 digest of the OTP is persisted; MongoDB TTL index + route checks expire codes after **5 minutes**.
- **Abuse Controls:** **30-second** per-email/purpose resend cooldown (`429` + `Retry-After` header), **5-attempt** lockout before invalidation, and `express-rate-limit` (`100 requests / 15 minutes`) with `trust proxy` enabled.

---

## 🧪 Testing, Linting & Production Build

### Backend Verification
```bash
cd backend

# Syntax check core modules
node --check server.js
node --check config.js
node --check database.js
node --check routes/auth.js
node --check utils/safeLog.js

# Run automated unit tests (uses Node's built-in test runner with mocked Mongoose & Nodemailer)
npm test
```

The backend suite ([backend/tests/backend.test.js](./backend/tests/backend.test.js)) covers `/health`, CORS normalization and `403` origin rejection, JWT middleware, missing `MONGO_URI` handling, serverless reconnection, secret redaction in logs, and the full OTP registration/login lifecycle.

### Frontend Verification
```bash
cd frontend

# Run ESLint
npm run lint

# Build production bundle into frontend/dist/
npm run build
```

> Manual end-to-end QA scenarios are documented in [TESTING.md](./TESTING.md). Currently, the frontend package does not include an automated unit or E2E test runner.

---

## 🛡️ Security Implementation

- **Startup Secret Enforcement:** Backend fails fast if `JWT_SECRET` is missing.
- **Credential-Free Client:** Zero SMTP keys or database secrets ever reach the React bundle.
- **Sanitized Env Loading & Secret Redaction:** `config.js` and `safeLog.js` trim accidental quotes/newlines from environment variables and redact `mongodb(+srv)://` credentials and `Bearer` tokens from diagnostic logs.
- **Strict CORS Allowlist:** `server.js` strips trailing slashes and permits only `CLIENT_URL`, `https://expenza-frontend.netlify.app`, `http://localhost:5173`, and `http://127.0.0.1:5173` with `credentials: true`, rejecting all other origins with `403`.
- **User-Scoped Queries & Input Validation:** Expenses and budgets always filter by `req.user.id`, validate MongoDB ObjectIds, and reject non-finite amounts or invalid calendar dates.

---

## ☁️ Deployment Guide (Netlify & Vercel)

### Backend on Vercel (`backend/vercel.json`)
1. Import the repository in **Vercel**, set **Production Branch** to `main`, and set **Root Directory** to `backend`.
2. Add all required backend environment variables (`MONGO_URI`, `JWT_SECRET`, `CLIENT_URL=https://expenza-frontend.netlify.app`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, and optionally `ADMIN_EMAIL`).
3. Ensure your MongoDB Atlas **Network Access** allows Vercel connections and your `MONGO_URI` points to your active Atlas cluster and database (`expenza`).
4. Deploy and confirm `GET https://expenza-backend.vercel.app/health` returns `{"status":"ok"}`.

### Frontend on Netlify (`frontend/public/_redirects`)
1. Connect the repository in **Netlify**, set **Branch to deploy** to `main`, **Base directory** to `frontend`, **Build command** to `npm run build`, and **Publish directory** to `frontend/dist` (or `dist` when base directory is `frontend`).
2. Set `VITE_API_URL=https://expenza-backend.vercel.app` in Netlify Environment Variables.
3. `frontend/public/_redirects` (`/* /index.html 200`) is automatically copied to `dist/_redirects` so refreshing routes like `/login` or `/dashboard` works cleanly.

---

## ⚠️ Known Limitations

- **Rule-Based ChatBot:** `POST /api/chat` uses deterministic keyword matching on the user's current-month database records rather than an external LLM API, and currently formats currency values in `₹`.
- **Language Selector:** Changing Language in Settings saves the preference to `localStorage` and updates `<html lang>`, while full UI localization strings are not yet translated.
- **Serverless In-Memory Rate Limit Counter:** `express-rate-limit` uses an in-memory store per serverless instance (though the 30-second OTP resend cooldown is enforced persistently in MongoDB via `Otp.lastSentAt`).
- **Automated Frontend Tests:** Verification relies on ESLint, Vite production builds, and manual testing via [TESTING.md](./TESTING.md).

---

## 🔭 Future Improvements

- Automated frontend component and Playwright E2E test suites
- Full multi-language UI translations (English, Hindi, Spanish)
- Dynamic currency formatting inside ChatBot replies
- Recurring expense automation and CSV/PDF statement export
- Multi-source income ledger beyond single monthly income profile

---

## 📄 License & Acknowledgements

Released under the [MIT License](./LICENSE).

### Project Contributors
- **Aaditya Prakash Tripathi** — Team Lead, Backend & Deployment Architecture
- **Shivam Diwakar** — Frontend UI & Analytics Engineering
- **Harsh Pandey** — Database Administration & MongoDB Modeling
