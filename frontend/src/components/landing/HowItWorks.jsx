import { motion as Motion, useReducedMotion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Create Your Account",
    text: "Verify your email with a 6-digit OTP and sign in securely.",
  },
  {
    number: "02",
    title: "Track Your Money",
    text: "Log expenses, set monthly income, and configure category budgets.",
  },
  {
    number: "03",
    title: "Understand Your Finances",
    text: "Use Bento analytics, 50/30/20 insights, and forecasts to stay on track.",
  },
];

export default function HowItWorks() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="how-it-works" className="scroll-mt-24 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#059669] dark:text-[#34D399]">
            How it works
          </p>
          <h2 className="mt-3 text-3xl font-bold text-[#0F172A] dark:text-[#F9FAFB] sm:text-4xl">
            Getting Started Is Simple
          </h2>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {steps.map((step, index) => (
            <Motion.article
              key={step.number}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: reduceMotion ? 0 : 0.35, delay: reduceMotion ? 0 : index * 0.06 }}
              className="bento-card p-7"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-sm font-bold text-[#059669] dark:text-[#34D399]">
                {step.number}
              </span>
              <h3 className="mt-5 text-lg font-bold text-[#0F172A] dark:text-[#F9FAFB]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[#64748B] dark:text-[#9CA3AF]">
                {step.text}
              </p>
            </Motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
