import DashboardPreview from "./DashboardPreview";

export default function ProductShowcase() {
  return (
    <section className="border-y border-[#E2E8F0] bg-white/60 py-20 dark:border-white/[0.08] dark:bg-[#111827]/60 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#059669] dark:text-[#34D399]">
            Product showcase
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0F172A] dark:text-[#F9FAFB] sm:text-4xl">
            Your Financial World. One Bento Dashboard.
          </h2>
          <p className="mt-3 text-base leading-7 text-[#64748B] dark:text-[#9CA3AF]">
            A calm, high-contrast overview of your income, expenses, budgets, and transactions—built for instant scanning.
          </p>
        </div>
        <div className="mt-10">
          <DashboardPreview />
        </div>
      </div>
    </section>
  );
}
