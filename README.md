# AK // Cabeçó d'Or — Guía de Escalada (Brutalist Astro Redesign)

Rediseño completo en **Astro** con estética **Neo-Brutalista suiza-alpina** de [akamerlander.xyz](https://www.akamerlander.xyz/), conservando toda la información, croquis, galerías, créditos y avisos de regulación 2026 del **Cabeçó d'Or (Busot, Alicante)**.

## Mejoras clave

- **Navegación estructurada y rápida:** Menú adaptable con submenús desplegables para **Peña Home** (`Deportiva` / `Multipitch`) y **Peña Alicante** (`Deportiva` / `Multipitch`), más barra sticky *scrollspy* en cada sector para saltar entre aproximación, descuelgues, subsectores y galerías.
- **Matriz comparativa en portada:** Tabla rápida para elegir sector en segundos según estado 2026, aproximación, altitud, orientación, sol/sombra y viento.
- **Visor de croquis con Zoom 2X:** Lightbox nativo (`<dialog>`) con navegación por teclado (`←`, `→`, `Z`, `Esc`) y zoom ampliable con scroll para leer números pequeños en el móvil o a pie de vía.
- **Buscador global de vías (`/buscador`):** Filtrado instantáneo por nombre, zona, modalidad (`Deportiva` / `Multipitch`), rango de grado y estado de apertura 2026.
- **100% autocontenido:** Las **175 imágenes** (croquis, mapas y galerías) están optimizadas localmente en `public/images/*.webp` con dimensiones registradas para evitar CLS.
- **Redirecciones legacy incluidas:** `/inicio`, `/pena-home-multipitch`, `/pena-alicante-deportiva` y `/pena-alicante-multipitch` redirigen a las nuevas rutas limpias.

## Estructura del proyecto

- `src/data/` — Datos tipados por zona (vías deportivas, multipitch, créditos, avisos 2026 y dimensiones de imagen).
- `src/components/` — `Navbar`, `SectorScrollspy`, `CragHero`, `AlertBanner`, `RouteTable`, `MultipitchCard`, `TopoGrid`, `TopoLightbox`, `Footer`.
- `src/pages/` — Inicio, Peña Home (Deportiva y Multipitch), Peña Alicante (Deportiva y Multipitch), Sherpa & Sherpita, Café Paraíso, Esquenall y Buscador.
- `scripts/sync-images.mjs` — Script para descargar/optimizar las imágenes originales a WebP y actualizar `src/data/image-dimensions.json`.

## Comandos

```bash
# Instalar dependencias
bun install

# Servidor local de desarrollo
bun run dev

# Build de producción (estático en dist/)
bun run build

# Previsualizar el build localmente
bun run preview

# Sincronizar/regenerar imágenes locales WebP
bun run sync-images
```

También compatible con `npm` / Node.js estándar.

## Aviso

La escalada es un deporte potencialmente peligroso que requiere los conocimientos técnicos precisos. Revisa siempre los croquis y el estado actualizado de las regulaciones por nidificación antes de escalar.

Fuente original: [akamerlander.xyz](https://www.akamerlander.xyz/) · Canal de YouTube: [@akamerlander73](https://www.youtube.com/@akamerlander73)
