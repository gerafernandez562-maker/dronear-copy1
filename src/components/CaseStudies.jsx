import { useReveal } from "../hooks/useReveal.js";

/**
 * @param {{ cases: { title: string, problem: string, action: string, result: string }[] }} props
 */
export default function CaseStudies({ cases }) {
  const { ref, visible } = useReveal();

  return (
    <section
      id="casos"
      ref={ref}
      className={`reveal border-t border-brand-line bg-brand-mist/40 scroll-mt-24 ${visible ? "reveal-visible" : ""}`}
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
            Trabajos recientes (casos modelo)
          </h2>
          <p className="mt-3 text-slate-600">
            Casos ficticios pero realistas, redactados como los presentaría un PM ante finanzas: problema → acción
            → resultado medible.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {cases.map((c) => (
            <article
              key={c.title}
              className="flex flex-col rounded-3xl border border-brand-line bg-white p-6 shadow-md sm:p-8"
            >
              <h3 className="font-display text-lg font-semibold text-brand-navy">{c.title}</h3>
              <dl className="mt-6 flex flex-1 flex-col gap-4 text-sm">
                <div>
                  <dt className="font-semibold text-red-800">Problema</dt>
                  <dd className="mt-1 text-slate-600">{c.problem}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-brand-sky-dark">Qué hicimos</dt>
                  <dd className="mt-1 text-slate-600">{c.action}</dd>
                </div>
                <div className="mt-auto rounded-2xl border border-brand-sky/30 bg-brand-sky-soft/80 p-4">
                  <dt className="font-semibold text-brand-navy">Resultado</dt>
                  <dd className="mt-1 font-medium text-slate-800">{c.result}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
