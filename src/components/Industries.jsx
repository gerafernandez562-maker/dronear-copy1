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
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Industrias donde el ROI se mide en comité
          </h2>
          <p className="mt-3 text-lg text-slate-400">
            Hablamos el idioma de obra, campo, planta y oficina de catastro. Los ejemplos son el puente entre
            capacidad técnica y compra B2B.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((ind) => (
            <div
              key={ind.sector}
              className="flex flex-col rounded-2xl border border-white/10 bg-gradient-to-b from-night-850 to-night-950 p-5 transition hover:-translate-y-0.5 hover:border-accent-green/40 hover:shadow-lg hover:shadow-accent-green/5"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-blue/15 text-accent-cyan ring-1 ring-white/10">
                  <SectorIcon name={ind.icon} className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-semibold text-white">{ind.sector}</h3>
              </div>
              <ul className="mt-4 flex-1 space-y-2 text-sm text-slate-400">
                {ind.examples.map((ex) => (
                  <li key={ex} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-blue" />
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
