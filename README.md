# Expenza

Expenza is a full-stack personal finance application for tracking expenses, managing category budgets, reviewing financial analytics, and receiving current-month spending insights.

The project uses a React/Vite frontend, an Express/MongoDB backend, JWT authentication, and server-issued OTP verification for registration and login.

## Key Features

- Public landing page with responsive navigation and product previews
- OTP-based registration and login
- User-scoped expense CRUD
- Monthly income profile management
- Category budget creation and progress tracking
- Dashboard summaries and current-month calculations
- Expense category, weekly, monthly, and income-versus-expense charts
- Recent transaction views
- AI-style financial insights and chatbot responses
- Expense forecasts based on available monthly history
- Light and dark themes
- Responsive desktop and mobile layouts
- Serverless-ready Vercel backend configuration

## Application Screenshots

Screenshots are not currently stored in the repository.

| Screen | Preview |
| --- | --- |
| Landing page | Screenshot coming soon |
| Dashboard | Screenshot coming soon |
| Transactions | Screenshot coming soon |
| Budget planner | Screenshot coming soon |

## Technology Stack

### Frontend

- React 19
- Vite 7
- React Router DOM
- Tailwind CSS
- Framer Motion
- Recharts
- React Icons
- React Hot Toast
- Fontsource Poppins

### Backend

- Node.js
- Express 5
- MongoDB and Mongoose
- JSON Web Tokens
- bcryptjs
- Nodemailer
- express-rate-limit

### Deployment

- Vercel frontend configuration
- Vercel serverless backend configuration

## Project Architecture

```text
Expenza/
├── backend/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── config.js
│   ├── database.js
│   ├── server.js
│   ├── vercel.json
│   └── .env.example
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── layouts/
│   │   ├── pages/
│   │   └── utils/
│   ├── .env.example
│   ├── eslint.config.js
│   ├── tailwind.config.js
│   ├── vercel.json
│   └── vite.config.js
├── .gitignore
├── README.md
└── TESTING.md
```

## Team Details and Contributions

### Aaditya Prakash Tripathi (Team Lead)

- Backend development and deployment
- Built the Node.js/Express API
- Implemented JWT authentication
- Handled deployment setup

### Shivam Diwakar

- Frontend development
- Designed and developed the React UI
- Implemented state management
- Built analytics pages

### HarshPandey

- Database administration
- Designed MongoDB models
- Managed Atlas configuration

## Prerequisites

- Node.js 20 or newer
- npm
- MongoDB Atlas or another MongoDB deployment
- A Gmail account with a Google app password for OTP email

## Installation

Clone the repository and install both applications:

```bash
git clone https://github.com/aadityahub-2025/Expenza.git
cd Expenza
cd backend
npm install
cd ../frontend
npm install
```

## Environment Configuration

Never commit real `.env` files or credentials.

### Backend

Copy the example file:

```bash
cd backend
cp .env.example .env
```

Windows Command Prompt:

```bat
cd backend
copy .env.example .env
```

| Variable | Required | Description |
| --- | --- | --- |
| `MONGO_URI` | Yes | MongoDB connection string |
| `JWT_SECRET` | Yes | Long random JWT signing secret |
| `PORT` | No | Local API port; defaults to `5000` |
| `CLIENT_URL` | Yes | Allowed frontend origin |
| `SMTP_HOST` | Yes | SMTP server hostname |
| `SMTP_PORT` | Yes | SMTP port, usually `587` |
| `SMTP_USER` | Yes | SMTP account username |
| `SMTP_PASS` | Yes | SMTP app password |
| `SMTP_FROM` | No | Sender address; defaults to `SMTP_USER` |
| `ADMIN_EMAIL` | No | Optional recipient for OTP activity notifications |

### Frontend

Copy the example file:

```bash
cd frontend
cp .env.example .env
```

Windows Command Prompt:

```bat
cd frontend
copy .env.example .env
```

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_API_URL` | Yes | Backend URL, such as `http://localhost:5000` |

## MongoDB Configuration

1. Create or use a MongoDB Atlas cluster.
2. Create a database user with read/write access.
3. Allow your local IP address in Network Access.
4. Copy the Atlas connection string.
5. Set `MONGO_URI` in `backend/.env`.
6. Replace URI-encoded special characters in the database password when required.

The application creates and uses the `User`, `Otp`, `Expense`, and `Budget` collections through Mongoose.

## Authentication Flow

1. A user submits registration or login details.
2. The backend validates the request and checks credentials where required.
3. The backend generates a six-digit OTP with `crypto.randomInt`.
4. Only a SHA-256 hash of the OTP is stored in MongoDB.
5. The OTP expires after five minutes.
6. A user has five verification attempts.
7. Resending is blocked for 30 seconds.
8. Successful verification deletes the OTP record and returns a JWT.
9. The frontend stores the JWT and loads protected application routes.

## API Overview

All protected routes require `Authorization: Bearer <token>`.

| Method | Endpoint | Authentication | Purpose |
| --- | --- | --- | --- |
| `GET` | `/health` | No | API health check |
| `POST` | `/api/auth/send-otp` | No | Send login or registration OTP |
| `POST` | `/api/auth/verify-register` | No | Verify OTP and create account |
| `POST` | `/api/auth/verify-login` | No | Verify OTP and issue JWT |
| `GET` | `/api/auth/me` | Yes | Get the current user |
| `PUT` | `/api/auth/profile` | Yes | Update monthly income |
| `GET` | `/api/expenses` | Yes | List user expenses |
| `POST` | `/api/expenses` | Yes | Create an expense |
| `PUT` | `/api/expenses/:id` | Yes | Update an expense |
| `DELETE` | `/api/expenses/:id` | Yes | Delete an expense |
| `GET` | `/api/budgets` | Yes | List category budgets |
| `POST` | `/api/budgets` | Yes | Create or update a category budget |
| `POST` | `/api/chat` | Yes | Request a finance chatbot response |

The legacy direct `/api/auth/login` and `/api/auth/register` routes are intentionally disabled.

## Frontend Routes

| Route | Access | Purpose |
| --- | --- | --- |
| `/` | Public | Landing page |
| `/login` | Public | OTP login |
| `/register` | Public | OTP registration |
| `/dashboard` | Protected | Overview dashboard |
| `/dashboard/transactions` | Protected | Transaction management |
| `/dashboard/budget` | Protected | Budget planner |
| `/dashboard/analytics` | Protected | Reports and analytics |
| `/dashboard/ai` | Protected | AI insights |
| `/dashboard/prediction` | Protected | Expense forecast |
| `/dashboard/profile` | Protected | Profile and monthly income |
| `/dashboard/settings` | Protected | Theme and currency settings |

## Running Locally

Start the backend:

```bash
cd backend
npm run dev
```

In a second terminal, start the frontend:

```bash
cd frontend
npm run dev
```

Open:

- Frontend: `http://localhost:5173`
- Backend health: `http://localhost:5000/health`

## Validation Commands

Frontend:

```bash
cd frontend
npm run lint
npm run build
```

Backend syntax checks:

```bash
cd backend
node --check server.js
node --check config.js
node --check database.js
node --check routes/auth.js
node --check routes/expenses.js
node --check routes/budgets.js
node --check routes/chat.js
```

Manual test coverage is documented in [TESTING.md](./TESTING.md).

## Deployment

### Backend

`backend/vercel.json` configures the Express application for Vercel serverless deployment.

Configure the backend environment variables in Vercel, including `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`, and SMTP settings.

### Frontend

`frontend/vercel.json` provides SPA rewrites for client-side routes.

Set `VITE_API_URL` to the deployed backend URL and deploy the `frontend` directory.

## Security Notes

- Never commit `.env` files or real credentials.
- JWT startup fails when `JWT_SECRET` is missing.
- Authentication routes are rate-limited.
- Expense and budget records are scoped to the authenticated user.
- OTP values are hashed and expire automatically.
- Password hashes are excluded from profile responses.
- CORS rejects origins outside the configured allowlist.
- Use a strong, unique JWT secret and database password.
- Rotate credentials immediately if they are exposed.

## Future Improvements

- Automated frontend and backend test suites
- Additional language translations
- Expanded income-entry workflows
- More advanced forecasting models
- Notification preferences
- Additional deployment environments
- Screenshot and visual documentation

## License

This project is available under the [MIT License](./LICENSE).
