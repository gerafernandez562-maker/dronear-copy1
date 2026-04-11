/**
 * @param {{
 *   brandName: string,
 *   slogan?: string,
 *   logoUrl?: string,
 *   address: string,
 *   email: string,
 *   social: { label: string, href: string }[]
 * }} props
 */
export default function Footer({ brandName, slogan, logoUrl, address, email, social }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-brand-line bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 lg:flex-row lg:items-start lg:justify-between lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
          {logoUrl && (
            <img
              src={logoUrl}
              alt=""
              className="h-12 w-auto max-w-[200px] object-contain object-left opacity-95"
              width={200}
              height={56}
              decoding="async"
            />
          )}
          <div>
            <p className="font-display text-lg font-semibold text-brand-navy">{brandName}</p>
            {slogan && <p className="mt-1 text-sm font-medium text-brand-sky-dark">{slogan}</p>}
            <p className="mt-2 max-w-sm text-sm text-slate-600">{address}</p>
            <a className="mt-3 inline-block text-sm font-medium text-brand-sky hover:text-brand-sky-dark hover:underline" href={`mailto:${email}`}>
              {email}
            </a>
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Redes (simulado)</p>
          <ul className="mt-3 flex flex-wrap gap-4 text-sm text-slate-700">
            {social.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="transition hover:text-brand-sky">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-brand-line bg-brand-mist/50 py-4 text-center text-xs text-slate-500">
        © {year} {brandName}. Datos aéreos para decisiones. Todos los derechos reservados.
      </div>
    </footer>
  );
}
