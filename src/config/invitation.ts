/**
 * Configuración central de la invitación.
 * Todo lo que probablemente quieras cambiar (textos, video, flor, botones,
 * ubicación y WhatsApp) vive en este archivo.
 */

export type Point = { x: number; y: number };

export const invitationConfig = {
  /** Nombre que se muestra en la pantalla de inicio (si el navegador bloquea el autoplay). */
  eventName: "Aurorita",

  video: {
    /** Video local. Reemplaza el archivo en public/videos/invitacion.mp4 */
    src: "/videos/invitacion.mp4",
    /** Imagen que se ve mientras carga el video. */
    poster: "/images/poster.jpg",
    /** Si el video no carga, se muestra esta imagen y luego aparecen el aviso y la flor. */
    fallbackImage: "/images/final-frame.jpg",
    /** Espera antes de mostrar el aviso cuando se usa la imagen de respaldo. */
    fallbackDelayMs: 2400,
    /**
     * Flor del último cuadro del video que la persona debe presionar.
     * Coordenadas en % relativas al cuadro completo del video (no al viewport):
     *  - x, y: centro de la flor (desde la esquina superior izquierda)
     *  - diameter: diámetro del área clickeable, en % del ancho del video
     */
    flower: { x: 49.1, y: 54.8, diameter: 29 },
  },

  /** Marco de ayuda que aparece arriba a la derecha cuando termina el video. */
  hint: {
    title: "¡Haz clic en la flor!",
    subtitle: "Presiona la flor para continuar",
    ariaLabel: "Presionar la flor para continuar",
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
    /** Imagen que se abre dentro del modal. Reemplaza public/images/invitacion.png */
    image: "/images/invitacion.png",
    alt: "Invitación de Aurorita",
  },

  location: {
    /** Coordenadas para Google Maps. Provisional: reemplazar por la ubicación real. */
    lat: -33.4489,
    lng: -70.6693,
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
  return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
}

export function getWhatsAppUrl(): string {
  const { phone, message } = invitationConfig.whatsapp;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
