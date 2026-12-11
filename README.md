# axis-portfolio

Landing de postulación de Nicolás García al equipo de Axis en Pormel. Reúne la motivación, las contribuciones al Design System, las iniciativas transversales, la forma de trabajo y la trayectoria en una sola página.

## Stack

- [Astro](https://astro.build) para la generación estática.
- TypeScript estricto.
- Tailwind CSS v4 más hojas de estilo propias.
- Fuentes Manrope e IBM Plex Mono servidas localmente con Fontsource.

La página no usa JavaScript de cliente salvo para el cambio de tema y el menú móvil.

## Scripts

```bash
npm install
npm run dev      # servidor de desarrollo en http://127.0.0.1:4321
npm run check    # chequeo de tipos de Astro
npm run build    # build estático en dist/
npm run preview  # sirve el build
```

## Estructura

```text
src/
  content/portfolio.ts   # todo el contenido de la página, tipado
  pages/index.astro      # la landing
  components/            # marca, enlaces de referencia y texto con resaltados
  layouts/Layout.astro   # documento base, tema y metadatos
  styles/                # estilos globales y de la home
  brand/pormel/          # paleta y logotipos
```

El texto se edita en `src/content/portfolio.ts`. Los fragmentos entre `**dobles asteriscos**` se muestran resaltados.

## Detalles

- Tema claro por defecto, con opción de modo oscuro que se recuerda entre visitas.
- Diseño adaptable desde 320 px, con navegación por teclado y foco visible.
- La página incluye `noindex`: está pensada para compartirse de forma interna.
