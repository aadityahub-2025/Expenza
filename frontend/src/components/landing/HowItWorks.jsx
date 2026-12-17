import { motion as Motion, useReducedMotion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Create Your Account",
    text: "Sign up and get started with Expenza.",
  },
  {
    number: "02",
    title: "Track Your Money",
    text: "Record your income and expenses in one place.",
  },
  {
    number: "03",
    title: "Understand Your Finances",
    text: "Use clear summaries and analytics to make informed decisions.",
  },
];

export default function HowItWorks() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="how-it-works" className="scroll-mt-24 bg-indigo-50/60 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-indigo">How it works</p>
          <h2 className="mt-4 text-3xl font-bold text-slate-950 sm:text-4xl">Getting Started Is Simple</h2>
        </div>

        <div className="relative mt-14 grid gap-6 lg:grid-cols-3">
          <div className="absolute left-[16%] right-[16%] top-10 hidden border-t-2 border-dashed border-indigo-200 lg:block" />
          {steps.map((step, index) => (
            <Motion.article
              key={step.number}
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : index * 0.1 }}
              className="relative rounded-3xl border border-white bg-white p-8 text-center shadow-lg"
            >
              <span className="relative z-10 mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand-indigo text-xl font-bold text-white shadow-xl shadow-indigo-200">
                {step.number}
              </span>
              <h3 className="mt-6 text-xl font-bold text-slate-900">{step.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{step.text}</p>
            </Motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
