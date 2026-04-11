import { IconChart, IconDrone } from "./Icons.jsx";

/**
 * @param {{
 *   eyebrow: string,
 *   headline: string,
 *   subheadline: string,
 *   primaryCta: { label: string, href: string },
 *   secondaryCta: { label: string, href: string },
 *   stats: { value: string, label: string }[]
 * }} props
 */
export default function Hero({
  eyebrow,
  headline,
  subheadline,
  primaryCta,
  secondaryCta,
  stats,
}) {
  const accentSplit = headline.includes(" en ") ? headline.split(" en ") : [headline, ""];
  const headMain = accentSplit[0];
  const headAccent = accentSplit[1];

  return (
    <section
      className="relative overflow-hidden border-b border-brand-line bg-white pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
      aria-labelledby="hero-heading"
    >
      <div className="pointer-events-none absolute inset-0 bg-hero-mesh" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(15,53,87,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(15,53,87,0.06) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-8">
        <div className="lg:col-span-7">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-sky/35 bg-brand-sky-soft px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-navy">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-sky animate-pulse-soft" />
            {eyebrow}
          </p>
          <h1
            id="hero-heading"
            className="font-display text-4xl font-bold leading-tight tracking-tight text-brand-navy sm:text-5xl lg:text-6xl"
          >
            {headAccent ? (
              <>
                {headMain} en <span className="text-gradient">{headAccent}</span>
              </>
            ) : (
              <span className="text-gradient">{headMain}</span>
            )}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-slate-600 sm:text-xl">{subheadline}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={primaryCta.href}
              className="inline-flex items-center justify-center rounded-full bg-brand-sky px-8 py-3.5 text-center text-base font-semibold text-white shadow-lg shadow-brand-sky/30 transition hover:bg-brand-sky-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-sky focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            >
              {primaryCta.label}
            </a>
            <a
              href={secondaryCta.href}
              className="inline-flex items-center justify-center rounded-full border-2 border-brand-navy/15 bg-white px-8 py-3.5 text-center text-base font-semibold text-brand-navy transition hover:border-brand-sky hover:bg-brand-sky-soft"
            >
              {secondaryCta.label}
            </a>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-3" role="list">
            {stats.map((s) => (
              <div
                key={s.label}
                role="listitem"
                className="rounded-2xl border border-brand-line bg-brand-mist/80 p-4 transition hover:border-brand-sky/40 hover:shadow-md"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-cool-gray">{s.label}</p>
                <p className="mt-1 font-display text-xl font-bold text-brand-navy sm:text-2xl">{s.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <div className="relative mx-auto aspect-square max-w-md lg:max-w-none">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-brand-sky/15 via-transparent to-brand-navy/10 blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl border border-brand-line bg-white p-6 shadow-xl shadow-slate-200/80 ring-1 ring-slate-100">
              <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                <span className="flex items-center gap-1.5 text-brand-navy">
                  <IconDrone className="h-4 w-4 text-brand-sky" />
                  Misión · overlay técnico
                </span>
                <span className="rounded bg-brand-sky-soft px-2 py-0.5 font-mono text-[10px] font-semibold text-brand-sky-dark">
                  LIVE
                </span>
              </div>

              <div className="relative mt-6 aspect-[4/3] overflow-hidden rounded-2xl border border-brand-line bg-gradient-to-b from-slate-50 to-brand-sky-soft/40">
                <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
                <svg
                  className="absolute inset-0 h-full w-full text-brand-sky/40 animate-float-slow"
                  viewBox="0 0 400 300"
                  aria-hidden="true"
                >
                  <defs>
                    <pattern id="hero-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#hero-grid)" />
                  <path
                    d="M60 220 L120 140 L200 180 L280 100 L340 160"
                    fill="none"
                    stroke="#0f3557"
                    strokeWidth="2"
                    opacity="0.45"
                  />
                  <circle cx="200" cy="120" r="40" fill="none" stroke="#1cb0e7" strokeWidth="1.5" opacity="0.55" />
                </svg>

                <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-brand-line bg-white/95 p-4 shadow-lg backdrop-blur">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-brand-sky-dark">Indicador consolidado</p>
                      <p className="mt-1 font-mono text-sm text-brand-navy">Δ costo evitado · escenario base</p>
                    </div>
                    <IconChart className="h-8 w-8 shrink-0 text-brand-sky" />
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-brand-mist">
                    <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-brand-navy to-brand-sky" />
                  </div>
                  <p className="mt-2 text-right text-xs text-brand-cool-gray">Proyección vs. línea de control</p>
                </div>
              </div>

              <ul className="mt-4 space-y-2 text-xs text-slate-600">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-navy" />
                  Ortomosaico + DTM listos para obra / GIS
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-sky" />
                  Capas de riesgo y prioridad para comité
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
