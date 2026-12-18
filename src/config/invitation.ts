/**
 * Configuración central de la invitación.
 * Todo lo que probablemente quieras cambiar (textos, video, flor, botones,
 * ubicación y WhatsApp) vive en este archivo.
 */

export type Point = { x: number; y: number };
export type VideoVariant = "mobile" | "desktop";

type VideoSource = {
  src: string;
  poster: string;
  fallbackImage: string;
  /**
   * Flor del último cuadro del video que la persona debe presionar.
   * Coordenadas en % relativas al cuadro completo del video (no al viewport):
   *  - x, y: centro de la flor (desde la esquina superior izquierda)
   *  - diameter: diámetro del área clickeable, en % del ancho del video
   */
  flower: { x: number; y: number; diameter: number };
};

export const invitationConfig = {
  /** Nombre que se muestra en la pantalla de inicio (si el navegador bloquea el autoplay). */
  eventName: "Aurorita",

  video: {
    /** Espera antes de mostrar el aviso cuando se usa la imagen de respaldo. */
    fallbackDelayMs: 2400,

    /**
     * Versión vertical HD (608×1080) para celulares en vertical (<= 640 px de ancho).
     * Usa la edición para móvil y reemplaza el tramo final por un encuadre centrado
     * en la flor con la abejita (el resto del video se conserva sin recomprimir).
     */
    mobile: {
      src: "/videos/invitacion-movil.mp4",
      poster: "/images/poster-movil.jpg",
      fallbackImage: "/images/final-frame-movil.jpg",
      flower: { x: 50.1, y: 74.4, diameter: 78 },
    } satisfies VideoSource,

    /** Versión original HD 1920×1080 (16:9) para desktop y pantallas horizontales. */
    desktop: {
      src: "/videos/invitacion.mp4",
      poster: "/images/poster.jpg",
      fallbackImage: "/images/final-frame.jpg",
      flower: { x: 48.9, y: 74.4, diameter: 28 },
    } satisfies VideoSource,
  },

  /** Marco de ayuda que aparece arriba a la derecha cuando termina el video. */
  hint: {
    title: "Ayuda a Aurorita a polinizar",
    subtitle: "Presiona la flor para continuar",
    ariaLabel: "Ayuda a Aurorita a polinizar. Presionar la flor para continuar",
  },

  /** Imagen que ocupa toda la pantalla cuando se presiona la flor. */
  menu: {
    background: "/images/menu-bg.jpg",
  },

  /**
   * Posición de cada botón, en % del área que ocupa la imagen del menú
   * (la imagen se muestra completa, a escala, centrada en la pantalla).
   * El punto es el centro del botón. Están ordenados en vertical y alternados
   * derecha / izquierda / derecha, repartidos de manera homogénea
   * (19 %, 50 %, 81 %).
   */
  buttons: {
    invitation: { x: 68, y: 19 },
    location: { x: 32, y: 50 },
    rsvp: { x: 68, y: 81 },
  } satisfies Record<string, Point>,

  invitation: {
    /** Imagen que se abre dentro del modal (public/images/invitacion.jpg). */
    image: "/images/invitacion.jpg",
    alt: "Invitación de Aurorita: ¡Mi primer añito! Sábado 9 de enero, 11:00 AM, Camino Villa Alegre, Parcela 29, lote 1, Melipilla.",
  },

  location: {
    /** Coordenadas para Google Maps. */
    lat: -33.634346,
    lng: -71.248665,
  },

  whatsapp: {
    /** Número en formato internacional, sin "+" ni espacios. */
    phone: "56923701829",
    /** Mensaje que se escribe automáticamente al abrir WhatsApp. */
    message:
      "¡Hola! 🐝🌸 Confirmo mi asistencia a la invitación de Aurorita. ¡Muchas gracias!",
  },
} as const;

export function getMapsUrl(): string {
  const { lat, lng } = invitationConfig.location;
  return `https://maps.google.com/?q=${lat},${lng}`;
}

export function getWhatsAppUrl(): string {
  const { phone, message } = invitationConfig.whatsapp;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
