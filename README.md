# DroneAr — landing estática (React + Vite)

Onepage B2B para servicios de inteligencia territorial y monitoreo con drones, con foco en **información accionable** (sin venta de equipos). Marca y paleta alineadas al logo institucional (tema claro).

## Estructura de carpetas

```
dronear/
├── index.html
├── package.json
├── vite.config.js
├── postcss.config.js
├── tailwind.config.js
├── README.md
├── .gitignore
├── public/
│   ├── DroneAr-logo.jpeg
│   └── favicon.svg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data/
    │   └── siteContent.js
    ├── hooks/
    │   └── useReveal.js
    └── components/
        ├── Icons.jsx
        ├── Header.jsx
        ├── Hero.jsx
        ├── ProblemSolution.jsx
        ├── Services.jsx
        ├── Industries.jsx
        ├── CaseStudies.jsx
        ├── Differentials.jsx
        ├── Process.jsx
        ├── CtaBanner.jsx
        ├── Contact.jsx
        ├── Footer.jsx
        └── WhatsAppFab.jsx
```

Tras `npm run build`, Vite genera la carpeta `dist/` (artefacto de producción, no versionada).

## Requisitos

- [Node.js](https://nodejs.org/) 18 o superior (recomendado 20 LTS)

## Instalación y desarrollo

```bash
cd dronear
npm install
npm run dev
```

Abre la URL que muestra Vite (por defecto `http://localhost:5173`).

## Build para producción

```bash
npm run build
npm run preview
```

La carpeta `dist/` contiene HTML/CSS/JS estáticos listos para subir a **Vercel**, **Netlify** o cualquier hosting estático.

### Vercel / Netlify

- Raíz del proyecto: este directorio (`dronear`).
- Comando de build: `npm run build`.
- Directorio de publicación: `dist`.

## Personalización rápida

- Marca, logo (`logoUrl`), slogan, contacto y WhatsApp: `src/data/siteContent.js` (`brand`, `footerLinks`).
- Secciones y copy: mismos objetos exportados en `siteContent.js`.
- Estilos y colores: `tailwind.config.js` y `src/index.css`.

El formulario de contacto usa `mailto:` (sitio 100 % estático). Para envío sin cliente de correo, podés integrar más adelante un proveedor (Formspree, Getform, etc.) sin cambiar el resto del sitio.
