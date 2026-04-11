import { useState } from "react";
import { IconDrone } from "./Icons.jsx";

/**
 * @param {{ brandName: string, links: { href: string, label: string }[] }} props
 */
export default function Header({ brandName, links }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-night-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-2 text-white transition hover:text-accent-cyan">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-night-800 text-accent-blue ring-1 ring-white/10">
            <IconDrone className="h-5 w-5" />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">{brandName}</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Principal">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-lg px-3 py-2 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contacto"
            className="ml-2 rounded-full bg-gradient-to-r from-accent-blue to-accent-green px-4 py-2 text-sm font-semibold text-night-950 shadow-lg shadow-accent-blue/20 transition hover:brightness-110"
          >
            Solicitar análisis
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border border-white/10 p-2 text-slate-200 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Abrir menú</span>
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-white/5 bg-night-900 md:hidden">
          <div className="flex flex-col gap-1 px-4 py-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-lg px-3 py-2 text-sm text-slate-200 hover:bg-white/5"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contacto"
              className="mt-2 rounded-full bg-gradient-to-r from-accent-blue to-accent-green px-4 py-2 text-center text-sm font-semibold text-night-950"
              onClick={() => setOpen(false)}
            >
              Solicitar análisis
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
