# Invitación Aurorita 🐝🌸

Invitación web interactiva hecha con **Next.js (App Router) + React + TypeScript**, con estética de la Abejita Chiquitita: cielo celeste, flores de colores, pasto verde y letras redondas.

## Flujo

1. **Video a pantalla completa** (la prioridad es móvil):
   - **Celulares en vertical** (`≤ 640 px` de ancho y orientación vertical): se usa `public/videos/invitacion-movil.mp4`, la **versión vertical HD 608×1080** a pantalla completa con `object-fit: cover` (nítida, sin fondos desenfocados). El tramo final muestra la flor con la abejita **centradas**.
   - **Desktop y pantallas horizontales**: se usa `public/videos/invitacion.mp4`, el **video original HD 1920×1080 (16:9)** completo y a escala (`object-fit: contain`); una copia muda y desenfocada del mismo video rellena los bordes.
   - Si el navegador bloquea el autoplay con sonido, aparece una pantalla **"Toca para comenzar"**; al tocarla el video se reproduce con audio.
   - Si el video no existe o falla, se muestra la imagen de respaldo correspondiente (`final-frame.jpg` o `final-frame-movil.jpg`) y el flujo continúa automáticamente.
2. **Aviso + flor**: cuando termina el video, el último cuadro queda de fondo y aparece un marco arriba a la derecha: **"Ayuda a Aurorita a polinizar"**. La flor del video queda marcada con un anillo animado y es clickeable.
3. **Menú**: al presionar la flor aparece una explosión de pétalos y se muestra la imagen `public/images/menu-bg.jpg` **completa y a escala** (`object-fit: contain`, centrada y sin recortes ni distorsión); una copia desenfocada de la misma imagen rellena el resto de la pantalla. Sobre la imagen se muestran 3 botones con **forma de flor amarilla** (SVG sin fondo, con ícono y texto adentro), ordenados en vertical y alternados **derecha / izquierda / derecha**, repartidos de manera homogénea:
   - **Invitación**: abre un modal con la imagen de la invitación.
   - **Ubicación**: abre Google Maps con la ubicación configurada.
   - **Confirmar Asistencia**: abre WhatsApp al `+56 9 2370 1829` con un mensaje preescrito.

## Estado actual (placeholders)

El video final ya está integrado. Quedan algunos elementos de ejemplo listos para reemplazar:

| Elemento | Estado actual | Dónde se reemplaza |
| --- | --- | --- |
| Video móvil (vertical) | 608×1080 HD, 19 s, ~4,6 MB. Usa la edición `Video_aurorita_editado` sin recomprimir hasta el segundo 13,27 y desde ahí un encuadre centrado en la flor y la abejita extraído del video original HD (CRF 14); audio AAC 192k normalizado a ≈ -16 LUFS | `public/videos/invitacion-movil.mp4` |
| Video desktop (16:9) | Video original HD 1920×1080, 19 s, ~9,5 MB. Stream de video **sin recomprimir** (idéntico al original); audio AAC 192k normalizado a ≈ -16 LUFS | `public/videos/invitacion.mp4` |
| Poster / respaldo | Primer y último cuadro de cada versión (desktop y móvil) | `public/images/poster.jpg`, `final-frame.jpg`, `poster-movil.jpg`, `final-frame-movil.jpg` |
| Flor clickeable | Móvil: `x: 50.1, y: 74.4, diameter: 78` (flor centrada). Desktop: `x: 48.9, y: 74.4, diameter: 28`. El área clickeable se recorta al área visible del video | `video.mobile.flower` / `video.desktop.flower` en `src/config/invitation.ts` |
| Imagen de invitación | Invitación final "¡Mi primer añito!" (1200×1600, JPG original) | `public/images/invitacion.jpg` |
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

- `video.mobile` y `video.desktop`: cada variante tiene `src`, `poster`, `fallbackImage` y `flower`.
  - La variante `mobile` se usa con `(max-width: 640px) and (orientation: portrait)` (`MOBILE_VIDEO_QUERY` en `src/components/InvitationExperience.tsx`) y se muestra con `object-fit: cover`; `desktop` se usa para el resto y se muestra con `object-fit: contain`.
- `video.fallbackDelayMs`: espera antes de avanzar cuando se usa la imagen de respaldo.
- `flower`: zona clickeable de la flor en el **último cuadro del video**, en porcentajes del cuadro completo del video (no del viewport):
  - `x`: centro horizontal (0–100, desde la izquierda).
  - `y`: centro vertical (0–100, desde arriba).
  - `diameter`: diámetro del área clickeable en % del ancho del video.
  - La posición se recalcula con el rectángulo real del video (`cover` en móvil, `contain` en desktop), así que queda alineada en cualquier pantalla.
- `hint`: textos del marco de ayuda.
- `menu.background`: imagen que se muestra completa y a escala al presionar la flor.
- `buttons`: posición de cada botón en % del **área que ocupa la imagen del menú** (`x`, `y`); el punto es el centro del botón. Por defecto: Invitación derecha arriba, Ubicación izquierda al centro y Confirmar Asistencia derecha abajo. El tamaño de los botones se calcula según el ancho de la imagen y el alto del viewport (variable CSS `--blob-size` en `.action-menu`), y la imagen se mide automáticamente al cargar para calcular su rectángulo `contain`.
- `invitation.image` / `invitation.alt`: imagen y texto alternativo del modal.
- `location.lat` / `location.lng`: ubicación para Google Maps (se abre como `https://maps.google.com/?q=lat,lng`).
- `whatsapp.phone` (sin `+` ni espacios) y `whatsapp.message`.

## Cómo reemplazar el video

1. Reemplaza `public/videos/invitacion.mp4` (versión desktop 16:9) y `public/videos/invitacion-movil.mp4` (versión vertical para celular) por los MP4 finales (H.264 + AAC). Si cambian de nombre, actualiza `video.desktop.src` / `video.mobile.src` en `src/config/invitation.ts`.
2. Actualiza los posters y respaldos: `public/images/poster.jpg`, `final-frame.jpg`, `poster-movil.jpg` y `final-frame-movil.jpg`.
3. Ajusta `video.desktop.flower` y `video.mobile.flower` según el último cuadro de cada video:
   - Abre una captura del último cuadro (por ejemplo `final-frame.jpg` o `final-frame-movil.jpg`) y anota el ancho `W` y alto `H` de la imagen.
   - `x = centro_x / W * 100`, `y = centro_y / H * 100`, `diameter = ancho_flor / W * 100` (deja un margen para que sea fácil de tocar).
4. En desktop el video se muestra completo y proporcional (`object-fit: contain`) con fondo desenfocado en los bordes; en móvil vertical se muestra a pantalla completa (`object-fit: cover`).

## Cómo reemplazar la invitación

La invitación final está en `public/images/invitacion.jpg` (1200×1600). Si la reemplazas, mantén un formato vertical (por ejemplo 3:4 o 4:5); el modal la muestra completa, ajustándola al alto de la pantalla. Si usas otro nombre o formato, actualiza `invitation.image` (y `invitation.alt`) en `src/config/invitation.ts`.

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
  images/         posters, final-frames (desktop y móvil), menu-bg e invitación
  videos/         invitacion.mp4 (desktop HD) e invitacion-movil.mp4 (vertical HD)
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
- El video móvil se armó con ffmpeg así: frames 0–397 de `Video_aurorita_editado.mp4` copiados sin recomprimir (stream copy) + `crop=608:1080:634:0` del video original 1920×1080 desde el segundo 13,2667 hasta el final (x264 CRF 14, `-tune animation`), con el audio AAC a 192k y `volume=-5dB`. El video desktop conserva el stream de video original bit a bit.
- El modal usa `<dialog>` nativo: cierra con `Escape`, con el botón ✕ y haciendo clic fuera.
- Se respeta `prefers-reduced-motion` para reducir animaciones.
- Fuentes locales (sin CDN): Baloo 2 y Fredoka en `src/app/fonts/`.
