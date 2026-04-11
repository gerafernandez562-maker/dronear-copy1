/**
 * @param {{ headline: string, subtext: string, buttonLabel: string, href: string }} props
 */
export default function CtaBanner({ headline, subtext, buttonLabel, href }) {
  return (
    <section className="mx-4 mb-16 sm:mx-6 lg:mx-8" aria-labelledby="cta-strong-heading">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl border border-brand-sky/30 bg-gradient-to-br from-brand-sky-soft via-white to-brand-mist p-8 shadow-xl shadow-brand-sky/10 sm:p-12 lg:p-14">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <h2
              id="cta-strong-heading"
              className="font-display text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl lg:text-[2.4rem] lg:leading-tight"
            >
              {headline}
            </h2>
            <p className="mt-4 max-w-2xl text-slate-700">{subtext}</p>
          </div>
          <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
            <a
              href={href}
              className="inline-flex w-full items-center justify-center rounded-full bg-brand-sky px-8 py-4 text-center text-base font-semibold text-white shadow-lg shadow-brand-sky/25 transition hover:bg-brand-sky-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-sky focus-visible:ring-offset-2 focus-visible:ring-offset-white sm:w-auto"
            >
              {buttonLabel}
            </a>
            <p className="text-xs text-slate-500">Respuesta típica en menos de un día hábil.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
