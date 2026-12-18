export type Size = { width: number; height: number };
export type Rect = { left: number; top: number; width: number; height: number };

/**
 * Calcula el rectángulo que ocupa un medio con `object-fit: cover` dentro de
 * un contenedor. Sirve para que la zona clickeable de la flor quede alineada
 * con el cuadro del video en cualquier pantalla (incluido móvil en vertical,
 * donde el video se recorta a los costados).
 */
export function getCoverRect(container: Size, media: Size): Rect {
  if (
    !container.width ||
    !container.height ||
    !media.width ||
    !media.height
  ) {
    return { left: 0, top: 0, width: container.width, height: container.height };
  }

  const scale = Math.max(
    container.width / media.width,
    container.height / media.height,
  );
  const width = media.width * scale;
  const height = media.height * scale;

  return {
    left: (container.width - width) / 2,
    top: (container.height - height) / 2,
    width,
    height,
  };
}

/**
 * Calcula el rectángulo que ocupa un medio con `object-fit: contain` dentro de
 * un contenedor: la imagen completa se ve a escala, sin recortes ni distorsión.
 */
export function getContainRect(container: Size, media: Size): Rect {
  if (
    !container.width ||
    !container.height ||
    !media.width ||
    !media.height
  ) {
    return { left: 0, top: 0, width: container.width, height: container.height };
  }

  const scale = Math.min(
    container.width / media.width,
    container.height / media.height,
  );
  const width = media.width * scale;
  const height = media.height * scale;

  return {
    left: (container.width - width) / 2,
    top: (container.height - height) / 2,
    width,
    height,
  };
}
