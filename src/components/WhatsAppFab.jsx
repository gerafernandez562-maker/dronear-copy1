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
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-accent-green text-night-950 shadow-lg shadow-accent-green/30 transition hover:scale-105 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-night-950 sm:bottom-8 sm:right-8"
      aria-label={label}
    >
      <IconWhatsApp className="h-7 w-7" />
    </a>
  );
}
