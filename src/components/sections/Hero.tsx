"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, Code2, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[760px] items-center overflow-hidden pt-28 sm:min-h-[820px]"
    >
      <div className="grid-texture absolute inset-0 opacity-70" />
      <div className="absolute right-[-12rem] top-[-10rem] size-[34rem] rounded-full bg-blue-500/[0.07] blur-[100px]" />
      <div className="section-shell relative grid items-center gap-14 py-20 lg:grid-cols-[1.12fr_0.88fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-7 flex flex-wrap items-center gap-3">
            <span className="eyebrow">Software Engineer</span>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/15 bg-emerald-400/[0.07] px-3 py-1.5 font-mono text-[0.68rem] text-emerald-300">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              Available to build
            </span>
          </div>
          <h1 className="text-[clamp(3.3rem,8vw,6.7rem)] font-semibold leading-[0.91] tracking-[-0.065em] text-white">
            Trevor<span className="block text-slate-500">Nwaocha.</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-8 text-slate-400 sm:text-xl">
            I design and develop{" "}
            <span className="text-slate-100">
              clean, scalable digital experiences
            </span>{" "}
            with modern web technologies.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-blue-500 px-5 text-sm font-semibold text-white shadow-[0_12px_35px_rgba(59,130,246,.24)] transition-all hover:-translate-y-0.5 hover:bg-blue-400"
            >
              Explore work <ArrowDownRight size={17} />
            </a>
            <a
              href="https://github.com/Eastland-Trevor"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/10 px-5 text-sm font-semibold text-slate-200 transition-all hover:border-white/20 hover:bg-white/[0.04]"
            >
              <Code2 size={17} /> GitHub
            </a>
          </div>
          <div className="mt-10 flex items-center gap-2 text-sm text-slate-500">
            <MapPin size={15} className="text-blue-400" /> Imo, Nigeria
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.96, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative mx-auto hidden w-full max-w-[430px] lg:block"
        >
          <div className="card-border relative overflow-hidden rounded-[2rem] p-3">
            <div className="overflow-hidden rounded-[1.35rem] border border-white/[0.07] bg-[#090c11]">
              <div className="flex h-11 items-center justify-between border-b border-white/[0.07] px-4">
                <div className="flex gap-1.5">
                  <span className="size-2 rounded-full bg-white/15" />
                  <span className="size-2 rounded-full bg-white/15" />
                  <span className="size-2 rounded-full bg-white/15" />
                </div>
                <span className="font-mono text-[9px] text-slate-600">
                  portfolio.tsx
                </span>
              </div>
              <div className="p-6 font-mono text-[12px] leading-7">
                <p>
                  <span className="text-purple-300">const</span>{" "}
                  <span className="text-blue-300">trevor</span> = &#123;
                </p>
                <p className="pl-5">
                  <span className="text-slate-500">role:</span>{" "}
                  <span className="text-emerald-300">
                    &quot;Software Engineer&quot;
                  </span>
                  ,
                </p>
                <p className="pl-5">
                  <span className="text-slate-500">degree:</span>{" "}
                  <span className="text-emerald-300">
                    &quot;First Class&quot;
                  </span>
                  ,
                </p>
                <p className="pl-5">
                  <span className="text-slate-500">focus:</span> [
                  <span className="text-amber-200">&quot;Web&quot;</span>,{" "}
                  <span className="text-amber-200">&quot;Mobile&quot;</span>],
                </p>
                <p className="pl-5">
                  <span className="text-slate-500">available:</span>{" "}
                  <span className="text-blue-300">true</span>
                </p>
                <p>&#125;;</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
