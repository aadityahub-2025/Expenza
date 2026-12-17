import { createElement } from "react";
import { LuChartPie, LuCoins, LuLightbulb, LuWallet } from "react-icons/lu";

const values = [
  { icon: LuCoins, title: "Smarter Expense Tracking", text: "Keep daily spending organized." },
  { icon: LuWallet, title: "Better Budget Control", text: "Monitor category limits clearly." },
  { icon: LuLightbulb, title: "Clear Financial Insights", text: "Turn activity into useful summaries." },
  { icon: LuChartPie, title: "One Place for Finances", text: "Bring core financial activity together." },
];

export default function ValueSection() {
  return (
    <section
      aria-label="Expenza benefits"
      className="border-y border-[#E2E8F0] bg-white/70 py-8 dark:border-white/[0.08] dark:bg-[#111827]/70"
    >
      <div className="mx-auto grid max-w-7xl gap-5 px-5 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {values.map(({ icon: ValueIcon, title, text }) => (
          <div key={title} className="flex items-start gap-3.5 rounded-2xl p-2">
            <span className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-2.5 text-[#059669] dark:text-[#34D399]">
              {createElement(ValueIcon)}
            </span>
            <div>
              <h2 className="text-sm font-semibold text-[#0F172A] dark:text-[#F9FAFB]">{title}</h2>
              <p className="mt-1 text-xs text-[#64748B] dark:text-[#9CA3AF]">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
