import { useState } from "react";
import { useReveal } from "../hooks/useReveal.js";
import { IconMail, IconWhatsApp } from "./Icons.jsx";

/**
 * @param {{ email: string, phoneDisplay: string, whatsappE164: string }} props
 */
export default function Contact({ email, phoneDisplay, whatsappE164 }) {
  const { ref, visible } = useReveal();
  const [status, setStatus] = useState("");

  const waBase = `https://wa.me/${whatsappE164}`;
  const waText = encodeURIComponent(
    "Hola, quiero coordinar un diagnóstico. Empresa: ___. Objetivo: ___."
  );
  const whatsappHref = `${waBase}?text=${waText}`;

  function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const nombre = String(data.get("nombre") || "").trim();
    const empresa = String(data.get("empresa") || "").trim();
    const mail = String(data.get("email") || "").trim();
    const mensaje = String(data.get("mensaje") || "").trim();

    if (!nombre || !empresa || !mail || !mensaje) {
      setStatus("Completá todos los campos para enviar.");
      return;
    }

    const subject = encodeURIComponent(`Consulta web · ${empresa}`);
    const body = encodeURIComponent(
      `Nombre: ${nombre}\nEmpresa: ${empresa}\nEmail: ${mail}\n\nMensaje:\n${mensaje}`
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setStatus("Se abrió tu cliente de correo. Si no ves nada, escribinos directamente.");
  }

  return (
    <section id="contacto" ref={ref} className={`reveal scroll-mt-24 ${visible ? "reveal-visible" : ""}`}>
      <div className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 rounded-3xl border border-brand-line bg-white p-6 shadow-lg sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-bold tracking-tight text-brand-navy">Contacto</h2>
            <p className="mt-3 text-slate-600">
              Dejá datos concretos: rubro, superficie o activo, y qué decisión necesitás tomar. Respondemos con
              alcance, formato de entrega y orden de magnitud de inversión.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-3 rounded-xl border border-brand-line bg-slate-50 px-4 py-3 text-sm text-brand-navy transition hover:border-brand-sky/50 hover:bg-brand-sky-soft/50"
              >
                <IconMail className="h-5 w-5 shrink-0 text-brand-sky" />
                <span>{email}</span>
              </a>
              <p className="flex items-center gap-3 rounded-xl border border-brand-line bg-slate-50 px-4 py-3 text-sm text-slate-600">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                  <IconWhatsApp className="h-5 w-5" />
                </span>
                <span>
                  WhatsApp:{" "}
                  <a className="font-medium text-brand-navy underline-offset-2 hover:underline" href={whatsappHref}>
                    {phoneDisplay}
                  </a>
                </span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm">
                  <span className="text-slate-600">Nombre y apellido</span>
                  <input
                    name="nombre"
                    type="text"
                    autoComplete="name"
                    className="mt-1.5 w-full rounded-xl border border-brand-line bg-white px-4 py-3 text-brand-navy outline-none ring-brand-sky/30 transition placeholder:text-slate-400 focus:border-brand-sky focus:ring-2"
                    placeholder="María Pérez"
                  />
                </label>
                <label className="block text-sm">
                  <span className="text-slate-600">Empresa / organismo</span>
                  <input
                    name="empresa"
                    type="text"
                    autoComplete="organization"
                    className="mt-1.5 w-full rounded-xl border border-brand-line bg-white px-4 py-3 text-brand-navy outline-none ring-brand-sky/30 transition placeholder:text-slate-400 focus:border-brand-sky focus:ring-2"
                    placeholder="SA, municipio, cooperativa…"
                  />
                </label>
              </div>
              <label className="block text-sm">
                <span className="text-slate-600">Email corporativo</span>
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  className="mt-1.5 w-full rounded-xl border border-brand-line bg-white px-4 py-3 text-brand-navy outline-none ring-brand-sky/30 transition placeholder:text-slate-400 focus:border-brand-sky focus:ring-2"
                  placeholder="nombre@empresa.com"
                />
              </label>
              <label className="block text-sm">
                <span className="text-slate-600">Mensaje</span>
                <textarea
                  name="mensaje"
                  rows={4}
                  className="mt-1.5 w-full resize-y rounded-xl border border-brand-line bg-white px-4 py-3 text-brand-navy outline-none ring-brand-sky/30 transition placeholder:text-slate-400 focus:border-brand-sky focus:ring-2"
                  placeholder="Ej.: necesitamos volumetría mensual de pilas + control de desvío de plataforma en obra X."
                />
              </label>

              {status && <p className="text-sm font-medium text-brand-sky-dark">{status}</p>}

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  className="inline-flex flex-1 items-center justify-center rounded-full bg-brand-navy px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-navy-deep sm:flex-none"
                >
                  Enviar por email
                </button>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border-2 border-brand-sky bg-brand-sky-soft px-8 py-3.5 text-sm font-semibold text-brand-navy transition hover:bg-white sm:flex-none"
                >
                  <IconWhatsApp className="h-5 w-5 text-emerald-600" />
                  Abrir WhatsApp
                </a>
              </div>
              <p className="text-xs text-slate-500">
                Sitio estático: el formulario abre tu aplicación de correo con el mensaje prearmado. No almacenamos
                datos en servidor.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
