# AK // CABEÇÓ D'OR — Guía de Escalada (Brutalist Astro Redesign)

<p align="left">
  <a href="https://akamerlander.vercel.app/"><img src="https://img.shields.io/badge/LIVE_DEMO-VERCEL-0D0D0D?style=for-the-badge&logo=vercel&logoColor=FFE600" alt="Live Demo on Vercel" /></a>
  <img src="https://img.shields.io/badge/ASTRO-7.5-FFE600?style=for-the-badge&logo=astro&logoColor=0D0D0D" alt="Astro 7.5" />
  <img src="https://img.shields.io/badge/TYPESCRIPT-STRICT-0047FF?style=for-the-badge&logo=typescript&logoColor=FFFFFF" alt="TypeScript Strict" />
  <img src="https://img.shields.io/badge/BUN-1.4-0D0D0D?style=for-the-badge&logo=bun&logoColor=FFFFFF" alt="Bun" />
  <img src="https://img.shields.io/badge/VÍAS-203-00E054?style=for-the-badge" alt="203 vías" />
  <img src="https://img.shields.io/badge/IMÁGENES-175_WEBP-FF3B00?style=for-the-badge" alt="175 WebP locales" />
</p>

Rediseño completo en **Astro 7** con estética **Neo-Brutalista suiza-alpina** de [akamerlander.xyz](https://www.akamerlander.xyz/), conservando toda la información, croquis, galerías, créditos y avisos de regulación 2026 del **Cabeçó d'Or (Busot, Alicante)** en una interfaz rápida, filtrable y legible a pie de vía.

### **[→ Abrir web en vivo: akamerlander.vercel.app](https://akamerlander.vercel.app/)**

![AK Cabeçó d'Or — Mockup Desktop y Mobile](./docs/mockup-hero.png)

---

## Características principales

- **Diseño Neo-Brutalista de alto contraste:** Bordes sólidos negros, sombras desplazadas, esquinas rectas y tipografías `Archivo Black`, `Space Grotesk` y `JetBrains Mono` pensadas para leerse bien en exterior.
- **Selector rápido de sectores en portada:** Alterna entre vista **Tarjetas** y **Tabla**, y filtra al instante por `Abiertos`, `Multipitch`, `Sombra mañana` o `Refugio viento`.
- **Información secundaria bajo demanda (sin saturar):**
  - Aviso de nidificación **2026** en una franja desplegable de 1 línea.
  - Barra compacta en cada sector (`Cómo llegar y mapas`, `Sol, viento y época`, `Créditos`) + botón **`? Descuelgues y reuniones`** en modal nativo `<dialog>`.
- **Pestañas de subsector con deep-linking `#hash`:** Navega pared a pared sin scroll infinito; los enlaces directos desde `/buscador` abren automáticamente la pestaña y la ficha exacta.
- **Vista dividida `Split Topo` + Visor con Zoom 2X:** Croquis fijo (`sticky`) a la izquierda y tabla de vías con filtros de grado a la derecha. Pulsa cualquier croquis o mapa para abrir el visor con zoom 2X y navegación por teclado (`←`, `→`, `Z`, `Esc`).
- **Multipitch en acordeón:** Listado compacto de largos con botón `Expandir / Contraer todas` y separación limpia entre croquis y galerías de fotos.
- **Buscador global (`/buscador`):** Filtrado instantáneo sobre los **203 registros** (insensible a acentos/diéresis), por zona, modalidad (`Deportiva` / `Multipitch`), grado y estado de apertura 2026.
- **100% autocontenido:** Las **175 imágenes** están optimizadas localmente en `public/images/*.webp` (`~36 MB` frente a `~140 MB` originales), con dimensiones registradas para evitar saltos de layout (CLS).

![Split Topo View — Peña Home Deportiva](./docs/mockup-topo.png)

---

## Sectores incluidos

| Zona | Sector | Modalidad | Grados | Aproximación | Altitud |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `01` | [**Penya de l'Home**](https://akamerlander.vercel.app/pena-home/deportiva) | Deportiva + Multipitch | `6a+ – 8b?` | `1h – 1h15′` | `950 m` |
| `02` | [**Peña Alicante**](https://akamerlander.vercel.app/pena-alicante/deportiva) | Deportiva + Multipitch | `V – 8b+` | `20′` | Barranco Caldero |
| `03` | [**Sherpa & Sherpita**](https://akamerlander.vercel.app/sherpa) | Deportiva | `6c – 8b+` | `35′` | `830 m` |
| `04` | [**Café Paraíso**](https://akamerlander.vercel.app/cafe-paraiso) | Deportiva | `7a – 7c+` | `45′ (10′ sobre Sherpa)` | `900 m` |
| `05` | [**Esquenall de l'Home**](https://akamerlander.vercel.app/esquenall) | Deportiva | `6a+ – 8a` | `45′` | `710 m` |

> Las rutas antiguas (`/inicio`, `/pena-home-multipitch`, `/pena-alicante-deportiva`, `/pena-alicante-multipitch`) incluyen redirección estática hacia las nuevas URLs limpias.

---

## Arquitectura del proyecto

```text
├── docs/                  # Mockups del README (mockup-hero.png, mockup-topo.png)
├── public/images/         # 175 imágenes WebP optimizadas localmente (0 hotlinks)
├── scripts/               # sync-images.mjs y manifiesto de descarga/conversión
└── src/
    ├── components/        # Navbar, CragHero, CragInfoBar, SubsectorTabs, RouteTable,
    │                      # MultipitchCard, TopoGrid, TopoLightbox, AlertBanner, GalleryDisclosure
    ├── data/              # Datos tipados por sector, índice de búsqueda y dimensiones WebP
    ├── layouts/           # Shell HTML5, metadatos y visor lightbox global
    ├── pages/             # Portada, 5 zonas (dep./multi.) y buscador global
    └── styles/            # Sistema de diseño Neo-Brutalista (global.css)
```

---

## Desarrollo local

```bash
# Instalar dependencias
bun install

# Servidor local de desarrollo
bun run dev

# Comprobación de tipos y plantillas Astro
bun run check

# Build de producción (estático en dist/)
bun run build

# Previsualizar el build localmente
bun run preview

# Regenerar/sincronizar imágenes WebP locales
bun run sync-images
```

También compatible con `npm` / Node.js (`>= 22.23.4`).

---

## Aviso de seguridad

La escalada es un deporte potencialmente peligroso que requiere los conocimientos técnicos precisos. Revisa siempre los croquis sobre el terreno y confirma el estado actualizado de las regulaciones por nidificación antes de escalar.

Fuente original: [akamerlander.xyz](https://www.akamerlander.xyz/) · Canal de YouTube: [@akamerlander73](https://www.youtube.com/@akamerlander73)
