# Endo sin filtro

**Una chica con endo, miles de historias compartidas.**

Sitio editorial, comunidad y ficha clínica interactiva para endometriosis, listo para publicar en **Cloudflare Pages** o **Cloudflare Workers (Static Assets)**.

## Páginas incluidas

- `/` — **Inicio**: portada editorial con gradiente amarillo, bloque de contexto, acceso por secciones, guía en 3 pasos, artículos destacados del blog y preguntas frecuentes.
- `/que-es-la-endo` — **Qué es la Endo**: mapa de síntomas por sistema e interactivo de mitos vs. evidencia clínica.
- `/historias` — **Historias**: testimonios reales filtrables por categoría con contador de empatía y formulario para compartir relato propio (persistencia local).
- `/blog` — **Blog**: diario editorial con búsqueda, filtros por categoría y vista completa de cada artículo (`/blog/<slug>`).
- `/preparar-consulta` — **Preparar consulta**: selector interactivo de síntomas (incluidos síntomas personalizados), escala EVA de dolor, sensaciones, patrón de sangrado, notas médicas, preguntas para el especialista, guardado local de múltiples fichas, descarga en `.html` imprimible / `.txt`, copia al portapapeles e impresión limpia en PDF.

## Desarrollo local

```bash
npm install
npm run dev
```

## Compilar y publicar en Cloudflare

```bash
npm run lint
npm run build
```

La carpeta de salida lista para producción es `dist/` (con `_redirects` y `_headers` incluidos para rutas SPA).

### Opción A: Cloudflare Pages (Git o CLI)
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- O desde CLI: `npx wrangler pages deploy dist --project-name=endo-sin-filtro`

### Opción B: Cloudflare Workers (Static Assets con `wrangler.jsonc`)
```bash
npm run build
npx wrangler deploy
```
