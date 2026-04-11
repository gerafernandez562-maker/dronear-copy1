import { useReveal } from "../hooks/useReveal.js";
import { SectorIcon } from "./Icons.jsx";

/**
 * @param {{
 *   industries: { sector: string, icon: string, examples: string[] }[]
 * }} props
 */
export default function Industries({ industries: items }) {
  const { ref, visible } = useReveal();

  return (
    <section id="industrias" ref={ref} className={`reveal scroll-mt-24 ${visible ? "reveal-visible" : ""}`}>
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
            Industrias donde el ROI se mide en comité
          </h2>
          <p className="mt-3 text-lg text-slate-600">
            Hablamos el idioma de obra, campo, planta y oficina de catastro. Los ejemplos son el puente entre
            capacidad técnica y compra B2B.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((ind) => (
            <div
              key={ind.sector}
              className="flex flex-col rounded-2xl border border-brand-line bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-sky/45 hover:shadow-lg"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-sky-soft text-brand-sky ring-1 ring-brand-line">
                  <SectorIcon name={ind.icon} className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-semibold text-brand-navy">{ind.sector}</h3>
              </div>
              <ul className="mt-4 flex-1 space-y-2 text-sm text-slate-600">
                {ind.examples.map((ex) => (
                  <li key={ex} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-sky" />
                    <span>{ex}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
