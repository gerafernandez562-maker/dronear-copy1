/**
 * @param {{
 *   brandName: string,
 *   address: string,
 *   email: string,
 *   social: { label: string, href: string }[]
 * }} props
 */
export default function Footer({ brandName, address, email, social }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-night-950">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 lg:flex-row lg:items-start lg:justify-between lg:px-8">
        <div>
          <p className="font-display text-lg font-semibold text-white">{brandName}</p>
          <p className="mt-2 max-w-sm text-sm text-slate-500">{address}</p>
          <a className="mt-3 inline-block text-sm text-accent-cyan hover:underline" href={`mailto:${email}`}>
            {email}
          </a>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Redes (simulado)</p>
          <ul className="mt-3 flex flex-wrap gap-4 text-sm text-slate-300">
            {social.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="transition hover:text-white">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5 py-4 text-center text-xs text-slate-600">
        © {year} {brandName}. Datos aéreos para decisiones. Todos los derechos reservados.
      </div>
    </footer>
  );
}
