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
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
      aria-labelledby="hero-heading"
    >
      <div className="pointer-events-none absolute inset-0 bg-hero-mesh" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(45,127,249,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(45,127,249,0.08) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-8">
        <div className="lg:col-span-7">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent-green/30 bg-accent-green/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-accent-mint">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-green animate-pulse-soft" />
            {eyebrow}
          </p>
          <h1
            id="hero-heading"
            className="font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            {headAccent ? (
              <>
                {headMain} en <span className="text-gradient">{headAccent}</span>
              </>
            ) : (
              <span className="text-gradient">{headMain}</span>
            )}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-slate-400 sm:text-xl">{subheadline}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={primaryCta.href}
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-accent-blue to-accent-cyan px-8 py-3.5 text-center text-base font-semibold text-night-950 shadow-xl shadow-accent-blue/25 transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-night-950"
            >
              {primaryCta.label}
            </a>
            <a
              href={secondaryCta.href}
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-8 py-3.5 text-center text-base font-medium text-white transition hover:border-accent-blue/50 hover:bg-white/10"
            >
              {secondaryCta.label}
            </a>
          </div>

          <dl className="mt-12 grid gap-6 sm:grid-cols-3">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-white/10 bg-night-900/60 p-4 backdrop-blur-sm transition hover:border-accent-blue/30"
              >
                <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">{s.label}</dt>
                <dd className="mt-1 font-display text-xl font-semibold text-white sm:text-2xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative lg:col-span-5">
          <div className="relative mx-auto aspect-square max-w-md lg:max-w-none">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-accent-blue/20 via-transparent to-accent-green/20 blur-2xl" />
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-night-850/90 p-6 shadow-2xl ring-1 ring-white/5">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <IconDrone className="h-4 w-4 text-accent-blue" />
                  Misión · overlay técnico
                </span>
                <span className="rounded bg-night-800 px-2 py-0.5 font-mono text-[10px] text-accent-cyan">LIVE</span>
              </div>

              <div className="relative mt-6 aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-night-900">
                <div className="absolute inset-0 bg-gradient-to-t from-night-950 via-night-950/40 to-transparent" />
                <svg
                  className="absolute inset-0 h-full w-full text-accent-blue/30 animate-float-slow"
                  viewBox="0 0 400 300"
                  aria-hidden="true"
                >
                  <defs>
                    <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                  <path
                    d="M60 220 L120 140 L200 180 L280 100 L340 160"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    opacity="0.6"
                  />
                  <circle cx="200" cy="120" r="40" fill="none" stroke="#34d399" strokeWidth="1.5" opacity="0.5" />
                </svg>

                <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/10 bg-night-950/90 p-4 backdrop-blur">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-accent-mint">Indicador consolidado</p>
                      <p className="mt-1 font-mono text-sm text-white">Δ costo evitado · escenario base</p>
                    </div>
                    <IconChart className="h-8 w-8 shrink-0 text-accent-blue" />
                  </div>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-night-800">
                    <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-accent-blue to-accent-green" />
                  </div>
                  <p className="mt-2 text-right text-xs text-slate-500">Proyección vs. línea de control</p>
                </div>
              </div>

              <ul className="mt-4 space-y-2 text-xs text-slate-400">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent-green" />
                  Ortomosaico + DTM listos para obra / GIS
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent-blue" />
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
