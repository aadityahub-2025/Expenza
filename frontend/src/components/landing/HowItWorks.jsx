import { motion as Motion, useReducedMotion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Create Your Account",
    text: "Verify with a secure email OTP and get started in seconds.",
  },
  {
    number: "02",
    title: "Track Your Money",
    text: "Record your income, expenses, and category budgets in one place.",
  },
  {
    number: "03",
    title: "Understand Your Finances",
    text: "Use smooth charts, AI insights, and predictions to make smarter choices.",
  },
];

export default function HowItWorks() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="how-it-works"
      className="scroll-mt-24 border-y border-white/10 bg-[#0b0e24] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-300">
            How it works
          </p>
          <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
            Getting Started Is Simple
          </h2>
        </div>

        <div className="relative mt-14 grid gap-6 lg:grid-cols-3">
          <div className="absolute left-[16%] right-[16%] top-10 hidden border-t-2 border-dashed border-violet-500/30 lg:block" />
          {steps.map((step, index) => (
            <Motion.article
              key={step.number}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : index * 0.08 }}
              className="relative rounded-3xl border border-white/12 bg-[#131533]/65 p-8 text-center backdrop-blur-xl"
            >
              <span className="relative z-10 mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 via-violet-500 to-purple-600 text-xl font-bold text-white shadow-[0_0_28px_rgba(139,92,246,0.45)]">
                {step.number}
              </span>
              <h3 className="mt-6 text-xl font-bold text-white">{step.title}</h3>
              <p className="mt-3 leading-7 text-slate-300/85">{step.text}</p>
            </Motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
