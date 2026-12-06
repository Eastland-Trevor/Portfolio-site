import { Braces, Database, Wrench } from "lucide-react";

const groups = [
  {
    icon: Braces,
    number: "01",
    title: "Frontend",
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "React Native",
      "Tailwind CSS",
    ],
  },
  {
    icon: Database,
    number: "02",
    title: "Backend",
    items: ["Node.js", "Python", "Java", "SQL"],
  },
  {
    icon: Wrench,
    number: "03",
    title: "Tools & Services",
    items: ["Git", "GitHub", "Appwrite", "Firebase", "Vercel", "Figma"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-y border-white/[.055] bg-white/[.012] py-24 sm:py-32"
    >
      <div className="section-shell">
        <span className="eyebrow">02 / Skills</span>
        <h2 className="mt-5 mb-12 max-w-xl text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
          My technical toolkit
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {groups.map((group) => {
            const Icon = group.icon;
            return (
              <article
                key={group.title}
                className="card-border rounded-3xl p-6 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <div className="grid size-11 place-items-center rounded-2xl border border-blue-400/15 bg-blue-500/[.07] text-blue-400">
                    <Icon size={19} />
                  </div>
                  <span className="font-mono text-xs text-slate-600">
                    {group.number}
                  </span>
                </div>
                <h3 className="mt-8 text-xl font-semibold text-white">
                  {group.title}
                </h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/[.07] bg-white/[.025] px-3 py-1.5 text-xs text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
