# Invitación Aurorita 🐝🌸

Invitación web interactiva hecha con **Next.js (App Router) + React + TypeScript**, con estética de la Abejita Chiquitita: cielo celeste, flores de colores, pasto verde y letras redondas.

## Flujo

1. **Video a pantalla completa**: al cargar la página se intenta reproducir `public/videos/invitacion.mp4` **completo y a escala** (`object-fit: contain`, en su proporción original 16:9 de 1920×1080, sin recortes ni zoom, siempre centrado); una copia muda y desenfocada del mismo video rellena los bordes de la pantalla (en móvil, el video queda centrado y la escena final de la abeja con la flor también queda al centro).
   - Si el navegador bloquea el autoplay con sonido, aparece una pantalla **"Toca para comenzar"**; al tocarla el video se reproduce con audio.
   - Si el video no existe o falla, se muestra `public/images/final-frame.jpg` y el flujo continúa automáticamente.
2. **Aviso + flor**: cuando termina el video, el último cuadro queda de fondo y aparece un marco arriba a la derecha: **"Ayuda a Aurorita a polinizar"**. La flor del video queda marcada con un anillo animado y es clickeable.
3. **Menú**: al presionar la flor aparece una explosión de pétalos y se muestra la imagen `public/images/menu-bg.jpg` **completa y a escala** (`object-fit: contain`, centrada y sin recortes ni distorsión); una copia desenfocada de la misma imagen rellena el resto de la pantalla. Sobre la imagen se muestran 3 botones con **forma de flor amarilla** (SVG sin fondo, con ícono y texto adentro), ordenados en vertical y alternados **derecha / izquierda / derecha**, repartidos de manera homogénea:
   - **Invitación**: abre un modal con la imagen de la invitación.
   - **Ubicación**: abre Google Maps con la ubicación configurada.
   - **Confirmar Asistencia**: abre WhatsApp al `+56 9 2370 1829` con un mensaje preescrito.

## Estado actual (placeholders)

El video final ya está integrado. Quedan algunos elementos de ejemplo listos para reemplazar:

| Elemento | Estado actual | Dónde se reemplaza |
| --- | --- | --- |
| Video | Video final original "cara aurorita" (1920×1080, 19 s, con audio; H.264 High@4.1 + AAC 160k, ~4,4 MB; audio normalizado a ≈ -16 LUFS) | `public/videos/invitacion.mp4` |
| Poster / respaldo | Primer y último cuadro del video final | `public/images/poster.jpg`, `public/images/final-frame.jpg` |
| Flor clickeable | Calibrada sobre el último cuadro del video final (`x: 48.9, y: 74.4, diameter: 28`); el área clickeable se recorta al área del video | `video.flower` en `src/config/invitation.ts` |
| Imagen de invitación | Tarjeta de ejemplo "Aurorita" (1080×1350) | `public/images/invitacion.png` |
| Fondo del menú | Imagen ilustrada de flores (upscale 4x de la referencia, 1452×2520), mostrada completa y a escala sobre un fondo desenfocado | `public/images/menu-bg.jpg` |
| Ubicación | Coordenadas `-33.634346, -71.248665` → `https://maps.google.com/?q=-33.634346,-71.248665` | `location` en `src/config/invitation.ts` |
| Posición de botones | Verticales y alternados derecha / izquierda / derecha (x: 68/32/68 % del área de la imagen, y: 19/50/81 %) | `buttons` en `src/config/invitation.ts` |
| Forma de botones | Flor amarilla de 8 pétalos en SVG (sin fondo), con ícono y texto adentro | `src/components/ActionButtons.tsx`, `src/components/flowerBlobPath.ts`, `src/app/globals.css` |
| Textos / nombre | "Aurorita" | `src/config/invitation.ts` |

## Cómo correr

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # exportación estática en out/
npm run typecheck
```

El proyecto usa `output: "export"`, así que `npm run build` genera archivos estáticos en `out/` que se pueden publicar en cualquier hosting (Vercel, Netlify, Cloudflare Pages, GitHub Pages, etc.).

## Configuración

Todo lo editable está en **`src/config/invitation.ts`**:

- `video.src`, `video.poster`, `video.fallbackImage`, `video.fallbackDelayMs`.
- `video.flower`: zona clickeable de la flor en el **último cuadro del video**, en porcentajes del cuadro completo del video (no del viewport):
  - `x`: centro horizontal (0–100, desde la izquierda).
  - `y`: centro vertical (0–100, desde arriba).
  - `diameter`: diámetro del área clickeable en % del ancho del video.
  - La posición se recalcula con el rectángulo real del video (`object-fit: contain`), así que queda alineada en cualquier pantalla.
- `hint`: textos del marco de ayuda.
- `menu.background`: imagen que se muestra completa y a escala al presionar la flor.
- `buttons`: posición de cada botón en % del **área que ocupa la imagen del menú** (`x`, `y`); el punto es el centro del botón. Por defecto: Invitación derecha arriba, Ubicación izquierda al centro y Confirmar Asistencia derecha abajo. El tamaño de los botones se calcula según el ancho de la imagen y el alto del viewport (variable CSS `--blob-size` en `.action-menu`), y la imagen se mide automáticamente al cargar para calcular su rectángulo `contain`.
- `invitation.image` / `invitation.alt`: imagen y texto alternativo del modal.
- `location.lat` / `location.lng`: ubicación para Google Maps (se abre como `https://maps.google.com/?q=lat,lng`).
- `whatsapp.phone` (sin `+` ni espacios) y `whatsapp.message`.

## Cómo reemplazar el video

1. Exporta el video final como **MP4 (H.264 + AAC)** y déjalo en `public/videos/invitacion.mp4` (mismo nombre: no hay que tocar código).
2. Si quieres actualizar el poster y la imagen de respaldo, reemplaza `public/images/poster.jpg` y `public/images/final-frame.jpg`.
3. Ajusta `video.flower` en `src/config/invitation.ts` según el último cuadro del video real:
   - Abre una captura del último cuadro (por ejemplo `final-frame.jpg`) y anota el ancho `W` y alto `H` de la imagen.
   - `x = centro_x / W * 100`, `y = centro_y / H * 100`, `diameter = ancho_flor / W * 100` (deja un margen para que sea fácil de tocar).
4. El video se muestra siempre completo y proporcional (`object-fit: contain`): si su proporción no coincide con la pantalla, los bordes se rellenan con una copia desenfocada del mismo video y la zona de la flor sigue quedando alineada.

## Cómo reemplazar la invitación

Reemplaza `public/images/invitacion.png` por la imagen final (se recomienda formato vertical 4:5, por ejemplo 1080×1350). El modal la muestra completa, ajustándola al alto de la pantalla. Si usas otro nombre o formato, actualiza `invitation.image` en la configuración.

## Cómo reemplazar el fondo del menú

Reemplaza `public/images/menu-bg.jpg` por la versión final de la ilustración (mientras más resolución, más nítida se verá en pantallas grandes). La imagen se muestra siempre completa y proporcional (`object-fit: contain`): si su proporción es distinta a la de la pantalla, los bordes se rellenan con una copia desenfocada de la misma imagen y la imagen mantiene su escala. Los botones se ubican automáticamente en relación con el área visible de la imagen. Si usas otro nombre, actualiza `menu.background` en `src/config/invitation.ts`. La forma de los botones se puede ajustar en `src/components/flowerBlobPath.ts` (contorno SVG) y su tamaño en `src/components/InvitationExperience.tsx` (`blobSize`) / `--blob-size` en `src/app/globals.css`.

## Publicación en GitHub Pages

El repo incluye `.github/workflows/deploy.yml`: en cada push a `main` compila el proyecto con `NEXT_PUBLIC_BASE_PATH` y publica `out/` en GitHub Pages.

- URL: https://bastiangallardo94.github.io/invitation-auroritax/
- Para que funcione, en **Settings → Pages** la fuente debe ser **GitHub Actions** (ya quedó configurado en este repo).

Para construir manualmente para un subdirectorio:

```bash
NEXT_PUBLIC_BASE_PATH=/invitation-auroritax npm run build
```

En Vercel o Netlify no se necesita `basePath` (basta con `npm run build` y publicar `out/`).

## Estructura

```
public/
  images/         poster, final-frame, menu-bg e invitación
  videos/         invitacion.mp4 (placeholder)
src/
  app/            layout, page, estilos globales, fuentes locales, ícono
  components/
    InvitationExperience.tsx   máquina de estados del flujo (intro → flor → menú)
    VideoStage.tsx             video fullscreen, autoplay, fallback
    HintCallout.tsx            marco de ayuda arriba a la derecha
    FlowerHotspot.tsx          flor clickeable alineada al video
    PetalBurst.tsx             pétalos al presionar la flor
    ActionButtons.tsx          los 3 botones con forma de flor amarilla
    flowerBlobPath.ts          contorno SVG de la flor de los botones
    InvitationModal.tsx        modal con la imagen (<dialog> nativo)
    icons.tsx                  íconos SVG
  config/invitation.ts         toda la configuración editable
  lib/                         geometría (object-fit: cover / contain) y rutas con basePath
```

## Notas

- El autoplay con sonido suele estar bloqueado por los navegadores; por eso existe la pantalla "Toca para comenzar". En cuanto el video tiene pista de audio real, esa pantalla aparecerá en la mayoría de los casos.
- El modal usa `<dialog>` nativo: cierra con `Escape`, con el botón ✕ y haciendo clic fuera.
- Se respeta `prefers-reduced-motion` para reducir animaciones.
- Fuentes locales (sin CDN): Baloo 2 y Fredoka en `src/app/fonts/`.
