import { FaCheckCircle } from "react-icons/fa";
import Illustration from "../Illustration";

const benefits = [
  "Understand where your money goes.",
  "Stay in control of everyday spending.",
  "Monitor your financial progress.",
  "Make more informed financial decisions.",
];

export default function BenefitsSection() {
  return (
    <section id="benefits" className="scroll-mt-24 bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-brand-indigo">Benefits</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Make Every Financial Decision Count
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Expenza brings your financial activity into a clear, approachable view so you can spend with intention and plan with confidence.
          </p>
          <div className="mt-8 space-y-4">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-start gap-3">
                <FaCheckCircle className="mt-1 shrink-0 text-emerald-500" />
                <p className="font-medium text-slate-700">{benefit}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-indigo-100 to-purple-100 blur-2xl" />
          <Illustration
            name="prediction-banner"
            alt="Financial trend illustration"
            loading="lazy"
            className="relative w-full rounded-[2rem] shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}
