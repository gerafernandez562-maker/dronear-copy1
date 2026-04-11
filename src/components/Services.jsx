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
      className={`reveal border-t border-white/5 bg-night-900/40 scroll-mt-24 ${visible ? "reveal-visible" : ""}`}
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Servicios orientados a valor
            </h2>
            <p className="mt-3 text-slate-400">
              Cada bloque responde a una pregunta de negocio: ¿dónde se pierde plata, tiempo o compliance? Los
              entregables técnicos son el medio; la decisión presupuestada es el fin.
            </p>
          </div>
          <p className="max-w-md rounded-2xl border border-white/10 bg-night-950/60 px-4 py-3 text-sm text-slate-400">
            <span className="font-semibold text-accent-cyan">Recordatorio:</span> no comercializamos equipos. Comercializamos
            informes, capas y criterios para ejecutar.
          </p>
        </div>

        <div className="mt-14 space-y-14">
          {blocks.map((block, idx) => (
            <article
              key={block.id}
              className="rounded-3xl border border-white/10 bg-night-850/50 p-6 shadow-xl shadow-black/20 sm:p-8"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <span className="text-xs font-mono text-accent-blue">0{idx + 1}</span>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-white">{block.title}</h3>
                  <p className="mt-2 max-w-2xl text-slate-400">{block.summary}</p>
                </div>
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                {block.items.map((item) => (
                  <div
                    key={item.name}
                    className="group rounded-2xl border border-white/10 bg-night-950/40 p-5 transition hover:border-accent-blue/40 hover:bg-night-950/70"
                  >
                    <h4 className="font-display text-lg font-semibold text-white group-hover:text-accent-cyan">
                      {item.name}
                    </h4>
                    <p className="mt-2 text-sm text-slate-500">
                      <span className="font-medium text-slate-400">Qué frena hoy:</span> {item.problem}
                    </p>
                    <p className="mt-3 text-sm text-slate-300">
                      <span className="font-medium text-accent-green">Impacto económico:</span> {item.benefit}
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
