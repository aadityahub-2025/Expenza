# Expenza Manual Testing

## Authentication

- [ ] Register with a new email and receive the OTP by email.
- [ ] Complete registration with the correct OTP and confirm the dashboard opens.
- [ ] Log out, then log in with the registered email and password.
- [ ] Complete login with the correct OTP.
- [ ] Enter five incorrect OTPs and confirm the OTP is invalidated.
- [ ] Request a second OTP immediately and confirm the 30-second cooldown.
- [ ] Wait for the cooldown and confirm resend succeeds.
- [ ] Confirm no EmailJS configuration or browser-generated OTP is used.

## Expenses

- [ ] Add an expense with an amount greater than zero and a valid date.
- [ ] Confirm the expense appears immediately in Transactions and Dashboard.
- [ ] Reject zero, negative, non-finite, and invalid-date values.
- [ ] Edit an expense and confirm the row updates immediately.
- [ ] Delete an expense and confirm the row disappears immediately.
- [ ] Confirm an expense entered at 1:00 AM IST appears under today's date.

## Budgets

- [ ] Set a positive budget for one or more categories.
- [ ] Save the budget and confirm the value persists after refresh.
- [ ] Set a limit to `0` and confirm it clears the limit.
- [ ] Confirm Budget Remaining uses only budgeted categories for the current month.
- [ ] Confirm Dashboard shows a real budget alert when spending exceeds a limit.
- [ ] Trigger a save failure and confirm an error toast appears.

## Dashboard and analytics

- [ ] Compare Dashboard Monthly Expense with Transactions for the current month.
- [ ] Compare Savings with monthly income minus current-month expenses.
- [ ] Confirm Current Balance matches Savings.
- [ ] Confirm Weekly Spending contains the last seven local days.
- [ ] Confirm Income vs Expense uses current-month income and expense.
- [ ] Confirm AI Insights uses current-month data and shows the top category.
- [ ] Confirm the empty insight state appears before any expense exists.

## Predictions and chatbot

- [ ] Confirm Predictions says "Not enough data" with fewer than three monthly history points.
- [ ] Confirm a forecast uses the average of the latest three months.
- [ ] Confirm the trend is Rising, Falling, or Stable.
- [ ] Ask "how much did I spend this month?" and compare the answer with Dashboard.
- [ ] Ask "what are my savings?" and compare with Dashboard Savings.
- [ ] Ask "how is my budget?" and confirm it uses current-month context.
- [ ] Ask "hi" and confirm it receives a greeting rather than a spending answer.
- [ ] Confirm the chatbot typing indicator uses animated dots.

## UI and responsiveness

- [ ] Confirm dark mode works on every page.
- [ ] Confirm Settings currency changes amounts app-wide after navigation.
- [ ] Confirm the mobile sidebar opens from the hamburger and closes after navigation.
- [ ] Confirm the Add Expense modal is usable on a narrow mobile viewport.
- [ ] Confirm charts and tables show skeleton loading states.
- [ ] Confirm empty tables and charts show useful empty states.
- [ ] Confirm all images have meaningful alt text and explicit dimensions.
- [ ] Confirm reduced-motion preferences disable nonessential animation.

## Build and deployment

- [ ] Run `npm run lint` in `frontend`.
- [ ] Run `npm run build` in `frontend`.
- [ ] Run `node --check` on changed backend files.
- [ ] Request `GET /health` from the deployed backend and confirm `{ "status": "ok" }`.
- [ ] Confirm direct navigation to a frontend route works after deployment.
