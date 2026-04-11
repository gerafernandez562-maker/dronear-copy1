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
        <div className="grid gap-10 rounded-3xl border border-white/10 bg-night-900/40 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-bold tracking-tight text-white">Contacto</h2>
            <p className="mt-3 text-slate-400">
              Dejá datos concretos: rubro, superficie o activo, y qué decisión necesitás tomar. Respondemos con
              alcance, formato de entrega y orden de magnitud de inversión.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-night-950/50 px-4 py-3 text-sm text-slate-200 transition hover:border-accent-blue/40"
              >
                <IconMail className="h-5 w-5 text-accent-blue" />
                <span>{email}</span>
              </a>
              <p className="flex items-center gap-3 rounded-xl border border-white/10 bg-night-950/50 px-4 py-3 text-sm text-slate-400">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-green/15 text-accent-green">
                  <IconWhatsApp className="h-5 w-5" />
                </span>
                <span>
                  WhatsApp:{" "}
                  <a className="text-white underline-offset-2 hover:underline" href={whatsappHref}>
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
                  <span className="text-slate-400">Nombre y apellido</span>
                  <input
                    name="nombre"
                    type="text"
                    autoComplete="name"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-night-950 px-4 py-3 text-white outline-none ring-accent-blue/40 transition placeholder:text-slate-600 focus:border-accent-blue/50 focus:ring-2"
                    placeholder="María Pérez"
                  />
                </label>
                <label className="block text-sm">
                  <span className="text-slate-400">Empresa / organismo</span>
                  <input
                    name="empresa"
                    type="text"
                    autoComplete="organization"
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-night-950 px-4 py-3 text-white outline-none ring-accent-blue/40 transition placeholder:text-slate-600 focus:border-accent-blue/50 focus:ring-2"
                    placeholder="SA, municipio, cooperativa…"
                  />
                </label>
              </div>
              <label className="block text-sm">
                <span className="text-slate-400">Email corporativo</span>
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-night-950 px-4 py-3 text-white outline-none ring-accent-blue/40 transition placeholder:text-slate-600 focus:border-accent-blue/50 focus:ring-2"
                  placeholder="nombre@empresa.com"
                />
              </label>
              <label className="block text-sm">
                <span className="text-slate-400">Mensaje</span>
                <textarea
                  name="mensaje"
                  rows={4}
                  className="mt-1.5 w-full resize-y rounded-xl border border-white/10 bg-night-950 px-4 py-3 text-white outline-none ring-accent-blue/40 transition placeholder:text-slate-600 focus:border-accent-blue/50 focus:ring-2"
                  placeholder="Ej.: necesitamos volumetría mensual de pilas + control de desvío de plataforma en obra X."
                />
              </label>

              {status && <p className="text-sm text-accent-mint">{status}</p>}

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  className="inline-flex flex-1 items-center justify-center rounded-full bg-gradient-to-r from-accent-blue to-accent-green px-8 py-3.5 text-sm font-semibold text-night-950 transition hover:brightness-110 sm:flex-none"
                >
                  Enviar por email
                </button>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-accent-green/40 bg-accent-green/10 px-8 py-3.5 text-sm font-semibold text-accent-mint transition hover:bg-accent-green/15 sm:flex-none"
                >
                  <IconWhatsApp className="h-5 w-5" />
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
