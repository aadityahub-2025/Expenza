import { createElement } from "react";
import { FaChartPie, FaCoins, FaLightbulb, FaWallet } from "react-icons/fa";

const values = [
  { icon: FaCoins, title: "Smarter Expense Tracking", text: "Keep daily spending organized." },
  { icon: FaWallet, title: "Better Budget Control", text: "Monitor category limits clearly." },
  { icon: FaLightbulb, title: "Clear Financial Insights", text: "Turn activity into useful summaries." },
  { icon: FaChartPie, title: "One Place for Your Finances", text: "Bring core financial activity together." },
];

export default function ValueSection() {
  return (
    <section aria-label="Expenza benefits" className="border-y border-slate-100 bg-white py-8">
      <div className="mx-auto grid max-w-7xl gap-5 px-5 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {values.map(({ icon: ValueIcon, title, text }) => (
          <div key={title} className="flex items-start gap-4 rounded-2xl p-3">
            <span className="rounded-xl bg-indigo-50 p-3 text-brand-indigo">
              {createElement(ValueIcon)}
            </span>
            <div>
              <h2 className="font-semibold text-slate-900">{title}</h2>
              <p className="mt-1 text-sm text-slate-500">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
