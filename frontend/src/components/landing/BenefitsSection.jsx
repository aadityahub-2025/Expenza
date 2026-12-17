import { FaCheckCircle } from "react-icons/fa";
import Illustration from "../Illustration";

const benefits = [
  "Understand where your money goes.",
  "Stay in control of everyday spending.",
  "Monitor your monthly budget progress.",
  "Make more informed financial decisions.",
];

export default function BenefitsSection() {
  return (
    <section id="benefits" className="scroll-mt-24 bg-[#080b1d] py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-300">
            Benefits
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Make Every Financial Decision Count
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-300 sm:text-lg">
            Expenza brings your financial activity into a clear, futuristic glass workspace so you can spend with intention and plan with confidence.
          </p>
          <div className="mt-8 space-y-4">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-start gap-3">
                <FaCheckCircle className="mt-1 shrink-0 text-emerald-400" />
                <p className="font-medium text-slate-200">{benefit}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-violet-600/25 to-fuchsia-600/20 blur-2xl" />
          <Illustration
            name="prediction-banner"
            alt="Financial trend illustration"
            loading="lazy"
            className="relative w-full rounded-[2rem] border border-white/15 shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}
