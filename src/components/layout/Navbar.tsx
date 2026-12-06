"use client";

import { useState } from "react";
import { Code2, Menu, X } from "lucide-react";

const links = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav className="glass mx-auto flex h-16 max-w-6xl items-center justify-between rounded-2xl px-4 sm:px-5">
        <a
          href="#top"
          className="group flex items-center gap-3"
          aria-label="Go to top"
        >
          <span className="grid size-9 place-items-center rounded-xl border border-blue-400/25 bg-blue-500/10 font-mono text-sm font-bold text-blue-300">
            TN
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-white sm:block">
            Trevor Nwaocha
          </span>
        </a>
        <div className="hidden items-center gap-7 md:flex">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-sm font-medium text-slate-400 transition-colors hover:text-white"
            >
              {label}
            </a>
          ))}
          <a
            href="https://github.com/Eastland-Trevor"
            target="_blank"
            rel="noreferrer"
            className="grid size-9 place-items-center rounded-full border border-white/10 text-slate-300 transition-colors hover:border-blue-400/40 hover:text-white"
            aria-label="GitHub profile"
          >
            <Code2 size={17} />
          </a>
        </div>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="grid size-10 place-items-center rounded-xl border border-white/10 text-slate-200 md:hidden"
          aria-expanded={open}
          aria-label={open ? "Close navigation" : "Open navigation"}
        >
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
        {open && (
          <div className="glass absolute left-4 right-4 top-[5.25rem] rounded-2xl p-3 md:hidden">
            {links.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white"
              >
                {label}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
