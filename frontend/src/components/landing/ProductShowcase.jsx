import DashboardPreview from "./DashboardPreview";

export default function ProductShowcase() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#080b1d] via-[#120e31] to-[#080b1d] py-20 lg:py-28">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/25 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-300">
            Product showcase
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Your Financial World. One Beautiful Dashboard.
          </h2>
          <p className="mt-4 text-base leading-8 text-slate-300 sm:text-lg">
            A clear overview of your income, expenses, budgets, and transactions—designed to help you understand your finances at a glance.
          </p>
        </div>
        <div className="mt-12">
          <DashboardPreview />
        </div>
      </div>
    </section>
  );
}
