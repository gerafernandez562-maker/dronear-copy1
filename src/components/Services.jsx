import { useReveal } from "../hooks/useReveal.js";

/**
 * @param {{
 *   blocks: {
 *     id: string,
 *     title: string,
 *     summary: string,
 *     items: { name: string, problem: string, benefit: string }[]
 *   }[]
 * }} props
 */
export default function Services({ blocks }) {
  const { ref, visible } = useReveal();

  return (
    <section
      id="servicios"
      ref={ref}
      className={`reveal border-t border-brand-line bg-brand-mist/50 scroll-mt-24 ${visible ? "reveal-visible" : ""}`}
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
              Servicios orientados a valor
            </h2>
            <p className="mt-3 text-slate-600">
              Cada bloque responde a una pregunta de negocio: ¿dónde se pierde plata, tiempo o compliance? Los
              entregables técnicos son el medio; la decisión presupuestada es el fin.
            </p>
          </div>
          <p className="max-w-md rounded-2xl border border-brand-line bg-white px-4 py-3 text-sm text-slate-600 shadow-sm">
            <span className="font-semibold text-brand-sky-dark">Recordatorio:</span> no comercializamos equipos.
            Comercializamos informes, capas y criterios para ejecutar.
          </p>
        </div>

        <div className="mt-14 space-y-14">
          {blocks.map((block, idx) => (
            <article
              key={block.id}
              className="rounded-3xl border border-brand-line bg-white p-6 shadow-md sm:p-8"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <span className="font-mono text-xs font-bold text-brand-sky">0{idx + 1}</span>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-brand-navy">{block.title}</h3>
                  <p className="mt-2 max-w-2xl text-slate-600">{block.summary}</p>
                </div>
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                {block.items.map((item) => (
                  <div
                    key={item.name}
                    className="group rounded-2xl border border-brand-line bg-slate-50/80 p-5 transition hover:border-brand-sky/50 hover:bg-white hover:shadow-md"
                  >
                    <h4 className="font-display text-lg font-semibold text-brand-navy group-hover:text-brand-sky-dark">
                      {item.name}
                    </h4>
                    <p className="mt-2 text-sm text-slate-600">
                      <span className="font-semibold text-slate-700">Qué frena hoy:</span> {item.problem}
                    </p>
                    <p className="mt-3 text-sm text-slate-700">
                      <span className="font-semibold text-brand-navy">Impacto económico:</span> {item.benefit}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
