import DashboardPreview from "./DashboardPreview";

export default function ProductShowcase() {
  return (
    <section className="bg-slate-950 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-300">Product showcase</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Your Financial World. One Beautiful Dashboard.
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-300">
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
