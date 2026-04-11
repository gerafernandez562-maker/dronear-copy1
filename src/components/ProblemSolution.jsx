import { useReveal } from "../hooks/useReveal.js";

/**
 * @param {{
 *   title: string,
 *   problems: { title: string, text: string }[],
 *   solutions: { title: string, text: string }[]
 * }} props
 */
export default function ProblemSolution({ title, problems, solutions }) {
  const { ref, visible } = useReveal();

  return (
    <section id="valor" ref={ref} className={`reveal scroll-mt-24 ${visible ? "reveal-visible" : ""}`}>
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
          <p className="mt-3 text-slate-400">
            El costo no está en el vuelo: está en la incertidumbre que genera operar sin una capa de verdad
            compartida entre campo, oficina técnica y finanzas.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-red-500/20 bg-red-500/5 p-6 sm:p-8">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-red-300/90">Problema</h3>
            <ul className="mt-6 space-y-5">
              {problems.map((p) => (
                <li key={p.title}>
                  <p className="font-medium text-white">{p.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">{p.text}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-accent-green/25 bg-accent-green/5 p-6 sm:p-8">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-accent-mint">Solución</h3>
            <ul className="mt-6 space-y-5">
              {solutions.map((s) => (
                <li key={s.title}>
                  <p className="font-medium text-white">{s.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">{s.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
