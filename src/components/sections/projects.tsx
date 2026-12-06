import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    name: "AI Travel Planning",
    description:
      "An AI-powered travel planning and trip management application with payments, an admin dashboard, analytics, and customer profiles.",
    tags: [
      "React",
      "TypeScript",
      "Appwrite",
      "Tailwind CSS",
      "Vite",
      "Syncfusion",
    ],
    live: "https://tourvisto-trev.vercel.app/",
    accent: "from-blue-500/25 to-cyan-300/5",
  },
  {
    name: "Cloud Storage Management",
    description:
      "A complete cloud storage experience for authentication, uploads, file management, sharing, search, sorting, and storage insights.",
    tags: ["React", "Appwrite", "Tailwind CSS"],
    live: null,
    accent: "from-violet-500/20 to-blue-400/5",
  },
  {
    name: "Trybemarket",
    description:
      "Co-developed an e-commerce web experience built with React and maintained through GitHub collaboration.",
    tags: ["React.js", "GitHub"],
    live: "https://trybemarket.online/",
    accent: "from-cyan-500/20 to-blue-500/5",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="border-y border-white/[.055] bg-white/[.012] py-24 sm:py-32"
    >
      <div className="section-shell">
        <div className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="eyebrow">04 / Projects</span>
            <h2 className="mt-5 text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
              Selected work
            </h2>
          </div>
          <a
            href="https://github.com/Eastland-Trevor"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-white"
          >
            View GitHub <ArrowUpRight size={15} />
          </a>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {projects.map((project, index) => (
            <article
              key={project.name}
              className="card-border group overflow-hidden rounded-[1.75rem]"
            >
              <div
                className={`relative h-56 overflow-hidden bg-gradient-to-br ${project.accent}`}
              >
                <div className="grid-texture absolute inset-0 opacity-50" />
                <div className="absolute left-1/2 top-10 w-[82%] -translate-x-1/2 rounded-t-xl border border-white/[.09] bg-[#0b0f15]/90 p-3 shadow-2xl transition-transform duration-500 group-hover:-translate-x-1/2 group-hover:-translate-y-2">
                  <div className="flex h-6 items-center gap-1.5 border-b border-white/[.06]">
                    <span className="size-1.5 rounded-full bg-white/20" />
                    <span className="size-1.5 rounded-full bg-white/20" />
                    <span className="size-1.5 rounded-full bg-white/20" />
                  </div>
                  <div className="grid grid-cols-[.35fr_.65fr] gap-3 p-3">
                    <div className="space-y-2">
                      <div className="h-2 w-14 rounded-full bg-blue-400/30" />
                      <div className="h-1.5 w-10 rounded-full bg-white/10" />
                      <div className="h-1.5 w-12 rounded-full bg-white/10" />
                    </div>
                    <div className="h-24 rounded-lg border border-white/[.055] bg-white/[.025] p-3">
                      <div className="mb-3 h-2 w-[55%] rounded-full bg-white/15" />
                      <div className="grid grid-cols-3 gap-2">
                        <div className="h-12 rounded-md bg-blue-400/10" />
                        <div className="h-12 rounded-md bg-white/[.05]" />
                        <div className="h-12 rounded-md bg-cyan-300/10" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <p className="mb-2 font-mono text-[10px] text-blue-400">
                  0{index + 1} / PROJECT
                </p>
                <h3 className="text-xl font-semibold text-white">
                  {project.name}
                </h3>
                <p className="mt-4 min-h-24 text-sm leading-6 text-slate-400">
                  {project.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/[.07] px-2.5 py-1 font-mono text-[10px] text-slate-500"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-300 hover:text-white"
                  >
                    Visit project <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
