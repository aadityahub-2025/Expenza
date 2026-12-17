import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user, updateProfile } = useAuth();

  const [monthlyIncome, setMonthlyIncome] = useState(0);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (user) {
      setMonthlyIncome(user.monthly_income || 0);
    }
  }, [user]);

  const initial = user?.name ? user.name.substring(0, 2).toUpperCase() : "US";

  const handleSave = async () => {
    setIsSaving(true);
    setMessage("");
    try {
      await updateProfile(monthlyIncome);
      setMessage("Profile updated successfully!");
    } catch {
      setMessage("Failed to update profile.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Profile</h1>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
          Manage your account details and monthly income baseline.
        </p>
      </div>

      <div className="glass-card glow-card-violet max-w-3xl p-6 sm:p-8">
        <div className="mb-8 flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-600 text-xl font-bold text-white shadow-[0_0_24px_rgba(139,92,246,0.45)]">
            {initial}
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {user?.name || "User"}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {user?.email || "email@example.com"}
            </p>
          </div>
        </div>

        <div className="mb-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300">
              Name
            </label>
            <input
              type="text"
              value={user?.name || ""}
              className="glass-input opacity-80"
              readOnly
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300">
              Email
            </label>
            <input
              type="text"
              value={user?.email || ""}
              className="glass-input opacity-80"
              readOnly
            />
          </div>
        </div>

        <div className="mb-6">
          <label className="mb-1.5 block text-xs font-medium text-slate-600 dark:text-slate-300">
            Monthly Income
          </label>
          <input
            type="number"
            min="0"
            value={monthlyIncome}
            onChange={(e) => setMonthlyIncome(e.target.value)}
            className="glass-input"
            placeholder="e.g. 75000"
          />
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            Used to calculate your balance, savings rate, and 50/30/20 AI insights.
          </p>
        </div>

        {message && (
          <div
            className={`mb-4 rounded-xl px-4 py-2.5 text-sm font-medium ${
              message.includes("success")
                ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300"
                : "bg-rose-500/15 text-rose-600 dark:text-rose-300"
            }`}
          >
            {message}
          </div>
        )}

        <button
          type="button"
          onClick={handleSave}
          disabled={isSaving}
          className="glass-btn-primary px-6 py-2.5"
        >
          {isSaving ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </div>
  );
}
