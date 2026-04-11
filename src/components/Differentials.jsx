import { useReveal } from "../hooks/useReveal.js";
import { IconShield } from "./Icons.jsx";

/**
 * @param {{ items: { title: string, text: string }[] }} props
 */
export default function Differentials({ items }) {
  const { ref, visible } = useReveal();

  return (
    <section ref={ref} className={`reveal scroll-mt-24 ${visible ? "reveal-visible" : ""}`}>
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-line bg-white px-3 py-1 text-xs font-semibold text-brand-navy shadow-sm">
              <IconShield className="h-4 w-4 text-brand-sky" />
              Diferenciales
            </div>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
              Menos storytelling aéreo. Más gobernanza de datos.
            </h2>
            <p className="mt-3 text-slate-600">
              Lo que comprás es un estándar de evidencia: útil para licitar, auditar, negociar con contratistas o
              ajustar insumos en campo.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {items.map((d) => (
              <li
                key={d.title}
                className="rounded-2xl border border-brand-line bg-white p-5 shadow-sm transition hover:border-brand-sky/40 hover:shadow-md"
              >
                <h3 className="font-display text-lg font-semibold text-brand-navy">{d.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{d.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
