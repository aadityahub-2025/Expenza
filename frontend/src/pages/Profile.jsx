import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import BentoCard from "../components/ui/BentoCard";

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
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-[#0F172A] dark:text-[#F9FAFB] sm:text-2xl">
          Profile
        </h1>
        <p className="mt-0.5 text-xs text-[#64748B] dark:text-[#9CA3AF] sm:text-sm">
          Account details and monthly income baseline.
        </p>
      </div>

      <BentoCard className="max-w-3xl p-6 sm:p-8">
        <div className="mb-7 flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-500/30 bg-emerald-500/15 text-lg font-bold text-[#059669] dark:text-[#34D399]">
            {initial}
          </div>
          <div>
            <h2 className="text-base font-bold text-[#0F172A] dark:text-[#F9FAFB]">
              {user?.name || "User"}
            </h2>
            <p className="text-sm text-[#64748B] dark:text-[#9CA3AF]">
              {user?.email || "email@example.com"}
            </p>
          </div>
        </div>

        <div className="mb-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#64748B] dark:text-[#9CA3AF]">
              Name
            </label>
            <input
              type="text"
              value={user?.name || ""}
              className="fintech-input opacity-80"
              readOnly
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#64748B] dark:text-[#9CA3AF]">
              Email
            </label>
            <input
              type="text"
              value={user?.email || ""}
              className="fintech-input opacity-80"
              readOnly
            />
          </div>
        </div>

        <div className="mb-6">
          <label className="mb-1.5 block text-xs font-medium text-[#64748B] dark:text-[#9CA3AF]">
            Monthly Income
          </label>
          <input
            type="number"
            min="0"
            value={monthlyIncome}
            onChange={(e) => setMonthlyIncome(e.target.value)}
            className="fintech-input tabular-nums"
            placeholder="e.g. 75000"
          />
          <p className="mt-2 text-xs text-[#64748B] dark:text-[#9CA3AF]">
            Used to calculate your balance, savings rate, and 50/30/20 AI insights.
          </p>
        </div>

        {message && (
          <div
            className={`mb-4 rounded-xl border px-4 py-2.5 text-sm font-medium ${
              message.includes("success")
                ? "border-emerald-500/25 bg-emerald-500/10 text-[#059669] dark:text-[#34D399]"
                : "border-red-500/25 bg-red-500/10 text-[#DC2626] dark:text-[#F87171]"
            }`}
          >
            {message}
          </div>
        )}

        <button
          type="button"
          onClick={handleSave}
          disabled={isSaving}
          className="fintech-btn-primary px-6"
        >
          {isSaving ? "Saving..." : "Save Changes"}
        </button>
      </BentoCard>
    </div>
  );
}
