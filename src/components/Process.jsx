import { useReveal } from "../hooks/useReveal.js";

/**
 * @param {{ steps: { step: number, title: string, text: string }[] }} props
 */
export default function Process({ steps }) {
  const { ref, visible } = useReveal();

  return (
    <section id="proceso" ref={ref} className={`reveal scroll-mt-24 ${visible ? "reveal-visible" : ""}`}>
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
            Proceso de trabajo
          </h2>
          <p className="mt-3 text-slate-600">
            Transparencia de punta a punta: cada etapa tiene un entregable que podés validar sin ser experto en
            drones.
          </p>
        </div>

        <ol className="relative mt-14 space-y-8 before:absolute before:left-[15px] before:top-2 before:h-[calc(100%-16px)] before:w-px before:bg-gradient-to-b before:from-brand-navy before:via-brand-sky before:to-brand-sky-soft sm:before:left-[19px]">
          {steps.map((s) => (
            <li key={s.step} className="relative flex gap-6 sm:gap-8">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-white bg-brand-sky-soft font-mono text-xs font-bold text-brand-navy shadow-sm ring-2 ring-brand-line sm:h-10 sm:w-10 sm:text-sm">
                {s.step}
              </span>
              <div className="rounded-2xl border border-brand-line bg-white p-5 shadow-sm sm:p-6">
                <h3 className="font-display text-xl font-semibold text-brand-navy">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
