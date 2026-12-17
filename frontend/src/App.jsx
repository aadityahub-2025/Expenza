import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

const MainLayout = lazy(() => import("./layouts/MainLayout"));

const LandingPage = lazy(() => import("./pages/LandingPage"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Transactions = lazy(() => import("./pages/Transactions"));
const Analytics = lazy(() => import("./pages/Analytics"));
const BudgetPlanner = lazy(() => import("./pages/BudgetPlanner"));
const AIInsights = lazy(() => import("./pages/AIInsights"));
const Predictions = lazy(() => import("./pages/Predictions"));
const Profile = lazy(() => import("./pages/Profile"));
const Settings = lazy(() => import("./pages/Settings"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));

import { useAuth } from "./context/AuthContext";
import Loader from "./components/Loader";

const ProtectedRoute = ({ children }) => {
  const { token } = useAuth();
  return token ? children : <Navigate to="/login" replace />;
};

export default function App() {
  return (
    <Suspense
      fallback={
        <div className="fintech-canvas flex min-h-screen items-center justify-center p-8">
          <div className="w-full max-w-md">
            <Loader rows={5} />
          </div>
        </div>
      }
    >
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="transactions" element={<Transactions />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="budget" element={<BudgetPlanner />} />
          <Route path="ai" element={<AIInsights />} />
          <Route path="prediction" element={<Predictions />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </Suspense>
  );
}