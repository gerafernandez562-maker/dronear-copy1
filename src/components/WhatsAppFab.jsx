import { IconWhatsApp } from "./Icons.jsx";

/**
 * @param {{ href: string, label?: string }} props
 */
export default function WhatsAppFab({ href, label = "WhatsApp" }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-emerald-600/30 transition hover:scale-105 hover:brightness-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50 sm:bottom-8 sm:right-8"
      aria-label={label}
    >
      <IconWhatsApp className="h-7 w-7" />
    </a>
  );
}
