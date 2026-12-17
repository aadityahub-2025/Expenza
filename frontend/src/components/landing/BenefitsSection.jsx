import { LuCircleCheck } from "react-icons/lu";
import Illustration from "../Illustration";

const benefits = [
  "Understand where your money goes.",
  "Stay in control of everyday spending.",
  "Monitor monthly category budget progress.",
  "Make more informed financial decisions.",
];

export default function BenefitsSection() {
  return (
    <section
      id="benefits"
      className="scroll-mt-24 border-t border-[#E2E8F0] bg-white/60 py-20 dark:border-white/[0.08] dark:bg-[#111827]/60 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#059669] dark:text-[#34D399]">
            Benefits
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0F172A] dark:text-[#F9FAFB] sm:text-4xl">
            Make Every Financial Decision Count
          </h2>
          <p className="mt-4 text-base leading-7 text-[#64748B] dark:text-[#9CA3AF]">
            Expenza brings your financial activity into a clear, focused interface so you can spend with intention and plan with confidence.
          </p>
          <div className="mt-7 space-y-3.5">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-start gap-3">
                <LuCircleCheck className="mt-0.5 shrink-0 text-base text-[#10B981]" />
                <p className="text-sm font-medium text-[#0F172A] dark:text-[#F9FAFB]">{benefit}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="bento-card p-3">
            <Illustration
              name="prediction-banner"
              alt="Financial trend illustration"
              loading="lazy"
              className="w-full rounded-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
