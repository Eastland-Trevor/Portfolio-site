import { BriefcaseBusiness, CalendarDays, CheckCircle2 } from "lucide-react";

const responsibilities = [
  "Completed a remote software engineering internship.",
  "Collaborated with a development team.",
  "Contributed to the company’s official web application.",
  "Participated in application maintenance and development.",
  "Worked with React, JavaScript, Node.js, React Native, GitHub, and Figma.",
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-32">
      <div className="section-shell">
        <div className="mb-12">
          <span className="eyebrow">03 / Experience</span>
        </div>
        <div className="grid gap-10 lg:grid-cols-[.38fr_.62fr]">
          <div>
            <h2 className="text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
              Experience
            </h2>
            <p className="mt-4 max-w-sm leading-7 text-slate-500">
              Professional experience shaped by collaboration, ownership, and
              continuous learning.
            </p>
          </div>
          <article className="card-border rounded-3xl p-6 sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex gap-4">
                <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-blue-500/[.09] text-blue-400">
                  <BriefcaseBusiness size={20} />
                </div>
                <div>
                  <p className="font-mono text-[11px] tracking-[.12em] text-blue-400">
                    INTERNSHIP
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-white sm:text-2xl">
                    Software Engineering Intern
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">Belachow</p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-2 rounded-full border border-white/[.07] px-3 py-2 text-xs text-slate-400">
                <CalendarDays size={13} /> May – Sep 2025
              </div>
            </div>
            <div className="mt-8 grid gap-3">
              {responsibilities.map((item) => (
                <div
                  key={item}
                  className="flex gap-3 rounded-2xl border border-white/[.055] bg-white/[.018] p-4"
                >
                  <CheckCircle2
                    size={16}
                    className="mt-0.5 shrink-0 text-blue-400"
                  />
                  <p className="text-sm leading-6 text-slate-400">{item}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
