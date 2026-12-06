import { GraduationCap, MapPin, Sparkles } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="section-shell">
        <div className="mb-12">
          <span className="eyebrow">01 / About</span>
        </div>
        <div className="grid gap-10 lg:grid-cols-[.88fr_1.12fr] lg:gap-16">
          <h2 className="max-w-md text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-white sm:text-5xl">
            Building at the intersection of{" "}
            <span className="text-blue-400">logic</span> and{" "}
            <span className="text-slate-500">experience.</span>
          </h2>
          <div>
            <p className="text-lg leading-8 text-slate-300 sm:text-xl">
              I’m Chiemela Nwaocha, a software engineer focused on creating
              reliable applications and polished digital experiences.
            </p>
            <p className="mt-5 leading-7 text-slate-400">
              I combine strong engineering fundamentals with thoughtful design,
              turning complex requirements into clear, responsive, and
              purposeful digital products.
            </p>
            <div className="mt-9 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/[.07] bg-white/[.025] p-5">
                <GraduationCap size={18} className="mb-5 text-blue-400" />
                <p className="text-sm font-semibold text-white">First Class</p>
                <p className="mt-1 text-xs text-slate-500">
                  BSc Software Engineering
                </p>
              </div>
              <div className="rounded-2xl border border-white/[.07] bg-white/[.025] p-5">
                <Sparkles size={18} className="mb-5 text-blue-400" />
                <p className="text-sm font-semibold text-white">2026</p>
                <p className="mt-1 text-xs text-slate-500">
                  Lead City University
                </p>
              </div>
              <div className="rounded-2xl border border-white/[.07] bg-white/[.025] p-5">
                <MapPin size={18} className="mb-5 text-blue-400" />
                <p className="text-sm font-semibold text-white">Imo, Nigeria</p>
                <p className="mt-1 text-xs text-slate-500">Remote-ready</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
