# Portafolio web — Ociel Gallardo (GallaDev)

Portafolio personal estático: **Astro 7 + TypeScript strict + Preact (islas) + GSAP/ScrollTrigger + Lenis + Three.js**. Español en `/`, inglés en `/en/`.

## Requisitos

- Node.js ≥ 22.23 (recomendado la versión del `engines` de `package.json`)

## Desarrollo

```bash
npm install
npm run dev
```

Build estático (salida en `dist/`):

```bash
npm run build
npm run preview
```

## Despliegue en Cloudflare Pages

1. Conecta este repositorio en [Cloudflare Pages](https://developers.cloudflare.com/pages/).
2. Configuración de build:
   - **Framework preset:** Astro (o None)
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Node version:** `22` (Variable de entorno `NODE_VERSION=22` si hace falta)
3. Despliega la rama que quieras publicar. El sitio es 100 % estático: no hace falta SSR ni adaptador de Cloudflare Workers.

También puedes publicar un build local:

```bash
npm run build
npx wrangler pages deploy dist --project-name=portafolio
```

## Accesibilidad de movimiento

Con `prefers-reduced-motion: reduce`:

- no se inicia Lenis
- no hay animaciones de scroll ni timeline del hero
- no se monta la escena Three.js (queda el fallback SVG)
- las view transitions se desactivan

## Identidad

Paleta A: fondo `#202124`, acento `#7A1F2B`, texto `#F5F0E8`. Tipografías autoalojadas: Manrope Variable + JetBrains Mono.
