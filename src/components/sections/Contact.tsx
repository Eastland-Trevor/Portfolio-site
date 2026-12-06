import { ArrowUpRight, Code2 } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="section-shell">
        <div className="relative overflow-hidden rounded-[2rem] border border-blue-400/15 bg-[#0d131d] px-6 py-14 sm:px-10 sm:py-16 lg:px-16">
          <div className="absolute -right-24 -top-32 size-80 rounded-full bg-blue-500/[.09] blur-[70px]" />
          <div className="relative max-w-3xl">
            <span className="eyebrow">05 / Contact</span>
            <h2 className="mt-6 max-w-2xl text-4xl font-semibold leading-[1.05] tracking-[-0.045em] text-white sm:text-6xl">
              Have an idea?{" "}
              <span className="text-slate-500">Let’s build it well.</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-400">
              I’m open to software engineering opportunities, collaborative
              projects, and conversations about thoughtful digital products.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://github.com/Eastland-Trevor"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-slate-950 transition-transform hover:-translate-y-0.5"
              >
                <Code2 size={17} /> GitHub profile <ArrowUpRight size={15} />
              </a>
              <a
                href="#top"
                className="inline-flex h-12 items-center rounded-full border border-white/10 px-5 text-sm font-semibold text-slate-300 hover:border-white/20 hover:text-white"
              >
                Back to top
              </a>
            </div>
          </div>
        </div>
        <footer className="flex flex-col gap-4 py-8 text-xs text-slate-600 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Chiemela Nwaocha. Built with care.</p>
          <p className="font-mono">Software Engineering · Nigeria</p>
        </footer>
      </div>
    </section>
  );
}
