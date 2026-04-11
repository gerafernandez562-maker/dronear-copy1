import { useCallback, useEffect, useId, useState } from "react";
import { useReveal } from "../hooks/useReveal.js";

function IconChevronLeft({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconChevronRight({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * @param {{
 *   items: { src: string, title: string, caption: string }[]
 * }} props
 */
export default function WorkGallery({ items }) {
  const { ref, visible } = useReveal();
  const regionId = useId();
  const trackId = `${regionId}-track`;
  const [index, setIndex] = useState(0);
  const count = items.length;

  const go = useCallback(
    (delta) => {
      if (count === 0) return;
      setIndex((i) => (i + delta + count) % count);
    },
    [count]
  );

  const onKeyDown = useCallback(
    (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        go(1);
      } else if (e.key === "Home") {
        e.preventDefault();
        setIndex(0);
      } else if (e.key === "End") {
        e.preventDefault();
        setIndex(count - 1);
      }
    },
    [go, count]
  );

  useEffect(() => {
    setIndex((i) => (count > 0 ? Math.min(i, count - 1) : 0));
  }, [count]);

  if (count === 0) return null;

  const current = items[index];

  return (
    <section
      id="trabajos"
      ref={ref}
      className={`reveal border-t border-brand-line bg-white scroll-mt-24 ${visible ? "reveal-visible" : ""}`}
      aria-labelledby="work-gallery-heading"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <h2 id="work-gallery-heading" className="font-display text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
            Trabajos realizados
          </h2>
          <p className="mt-3 text-slate-600">
            Registros reales de campaña: fotogrametría y modelado 3D, inspección térmica, líneas eléctricas, parques
            solares, torres de telecomunicaciones y entornos industriales, según el tipo de trabajo de cada relevamiento.
          </p>
        </div>

        <div className="mt-10">
          <div
            id={regionId}
            className="rounded-3xl border border-brand-line bg-slate-50 shadow-md outline-none ring-brand-sky/40 focus-visible:ring-2"
            role="region"
            aria-roledescription="carrusel"
            aria-labelledby="work-gallery-heading"
            aria-label={`Galería de ${count} fotos. ${current.title}.`}
            tabIndex={0}
            onKeyDown={onKeyDown}
          >
            <div className="relative overflow-hidden rounded-t-3xl">
              <div
                id={trackId}
                className="flex items-stretch motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out"
                style={{ transform: `translateX(-${index * 100}%)` }}
              >
                {items.map((item, i) => (
                  <div
                    key={item.src}
                    className="min-h-0 min-w-full shrink-0 flex-[0_0_100%]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-200 sm:aspect-video">
                      <img
                        src={item.src}
                        alt={item.title}
                        className="absolute inset-0 h-full w-full object-cover"
                        loading={i === 0 ? "eager" : "lazy"}
                        decoding="async"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="pointer-events-none absolute inset-y-0 left-0 right-0 flex items-center justify-between px-2 sm:px-3">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  className="pointer-events-auto inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-line bg-white/95 text-brand-navy shadow-md backdrop-blur-sm transition hover:border-brand-sky/50 hover:bg-white hover:text-brand-sky-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-sky"
                  aria-controls={trackId}
                  aria-label="Foto anterior"
                >
                  <IconChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  className="pointer-events-auto inline-flex h-11 w-11 items-center justify-center rounded-full border border-brand-line bg-white/95 text-brand-navy shadow-md backdrop-blur-sm transition hover:border-brand-sky/50 hover:bg-white hover:text-brand-sky-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-sky"
                  aria-controls={trackId}
                  aria-label="Foto siguiente"
                >
                  <IconChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="border-t border-brand-line bg-white px-5 py-5 sm:px-6 sm:py-6" aria-live="polite">
              <h3 className="font-display text-base font-semibold text-brand-navy sm:text-lg">{current.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{current.caption}</p>
            </div>
          </div>

          <div className="mt-4 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-6">
            <p className="order-2 text-sm text-slate-500 sm:order-1">
              {index + 1} / {count}
            </p>
            <div className="order-1 flex flex-wrap justify-center gap-2 sm:order-2" role="group" aria-label="Ir a una foto">
              {items.map((item, i) => (
                <button
                  key={item.src}
                  type="button"
                  aria-current={i === index ? "true" : undefined}
                  aria-label={`${item.title}, foto ${i + 1} de ${count}`}
                  onClick={() => setIndex(i)}
                  className={`h-2.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-sky focus-visible:ring-offset-2 ${
                    i === index ? "w-8 bg-brand-sky" : "w-2.5 bg-slate-300 hover:bg-slate-400"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
