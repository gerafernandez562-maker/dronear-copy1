import { useState } from "react";

/**
 * @param {{ brandName: string, logoUrl: string, links: { href: string, label: string }[] }} props
 */
export default function Header({ brandName, logoUrl, links }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-brand-line bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-3 transition opacity-90 hover:opacity-100">
          <img
            src={logoUrl}
            alt={brandName}
            className="h-9 w-auto max-h-10 object-contain object-left sm:h-10 sm:max-h-11"
            width={180}
            height={48}
            decoding="async"
          />
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Principal">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-brand-navy/80 transition hover:bg-brand-sky-soft hover:text-brand-navy"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contacto"
            className="ml-2 rounded-full bg-brand-sky px-4 py-2 text-sm font-semibold text-white shadow-md shadow-brand-sky/25 transition hover:bg-brand-sky-dark"
          >
            Solicitar análisis
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border border-brand-line p-2 text-brand-navy md:hidden"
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
        <div id="mobile-menu" className="border-t border-brand-line bg-white md:hidden">
          <div className="flex flex-col gap-1 px-4 py-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-brand-navy hover:bg-brand-mist"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contacto"
              className="mt-2 rounded-full bg-brand-sky py-2.5 text-center text-sm font-semibold text-white"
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
