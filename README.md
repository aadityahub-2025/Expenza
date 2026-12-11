# Expenza

Expenza is a full-stack expense tracker built with React 19, Vite, Tailwind CSS, Express 5, and MongoDB. It includes OTP authentication, budgets, analytics, AI-style insights, forecasts, and a finance chatbot.

## Prerequisites

- Node.js 20 or later
- npm
- A MongoDB database
- A Gmail account with an app password for OTP email

## Local setup

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Windows Command Prompt:

```bat
cd backend
npm install
copy .env.example .env
npm run dev
```

### 2. Frontend

In a second terminal:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Windows Command Prompt:

```bat
cd frontend
npm install
copy .env.example .env
npm run dev
```

The frontend runs at `http://localhost:5173` and the API at `http://localhost:5000`.

## Environment variables

### Backend

| Variable | Required | Description |
| --- | --- | --- |
| `MONGO_URI` | Yes | MongoDB connection string |
| `JWT_SECRET` | Yes | Long random signing secret |
| `PORT` | No | Local API port; defaults to `5000` |
| `CLIENT_URL` | Yes | Allowed frontend origin |
| `SMTP_HOST` | Yes | SMTP server host |
| `SMTP_PORT` | Yes | SMTP port; use `587` for STARTTLS or `465` for implicit TLS |
| `SMTP_USER` | Yes | SMTP account username |
| `SMTP_PASS` | Yes | Gmail app password |
| `SMTP_FROM` | No | Sender address; defaults to `SMTP_USER` |
| `ADMIN_EMAIL` | No | Recipient for OTP activity notifications |

### Frontend

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_API_URL` | Yes | Public backend URL |

Never commit `.env` files or real credentials.

## Gmail SMTP setup

1. Enable 2-step verification for the Gmail account.
2. Create a Google app password for Mail.
3. Set `SMTP_USER` to the Gmail address and `SMTP_PASS` to the app password.
4. Keep `SMTP_HOST=smtp.gmail.com`.
5. Use `SMTP_PORT=587` unless your provider requires `465`.

The app stores only an OTP hash, expires codes after five minutes, limits verification to five attempts, and applies a 30-second resend cooldown.

## Commands

```bash
# Frontend
cd frontend
npm run dev
npm run lint
npm run build
npm run preview

# Backend
cd backend
npm run dev
npm start
```

## Deployment

The backend is configured for Vercel serverless deployment through `backend/vercel.json`. Set the backend environment variables in the Vercel project, set `CLIENT_URL` to the production frontend origin, and deploy the `backend` directory.

The frontend is configured for Vercel through `frontend/vercel.json`. Set `VITE_API_URL` to the deployed backend URL and deploy the `frontend` directory. The frontend uses SPA rewrites for client-side routes.

## Security notes

- JWT startup fails when `JWT_SECRET` is missing.
- Authentication endpoints are rate-limited.
- Expense and budget records are scoped to the authenticated user.
- OTP records use a TTL index and are deleted after successful verification.
- The app does not use browser-side EmailJS OTP generation.
