/**
 * @param {{ headline: string, subtext: string, buttonLabel: string, href: string }} props
 */
export default function CtaBanner({ headline, subtext, buttonLabel, href }) {
  return (
    <section className="mx-4 mb-16 sm:mx-6 lg:mx-8" aria-labelledby="cta-strong-heading">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl border border-accent-blue/30 bg-gradient-to-br from-accent-blue/20 via-night-850 to-accent-green/15 p-8 shadow-2xl shadow-accent-blue/10 sm:p-12 lg:p-14">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <h2
              id="cta-strong-heading"
              className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.4rem] lg:leading-tight"
            >
              {headline}
            </h2>
            <p className="mt-4 max-w-2xl text-slate-200/90">{subtext}</p>
          </div>
          <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
            <a
              href={href}
              className="inline-flex w-full items-center justify-center rounded-full bg-white px-8 py-4 text-center text-base font-semibold text-night-950 shadow-lg transition hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-night-900 sm:w-auto"
            >
              {buttonLabel}
            </a>
            <p className="text-xs text-slate-400">Respuesta típica en menos de un día hábil.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
