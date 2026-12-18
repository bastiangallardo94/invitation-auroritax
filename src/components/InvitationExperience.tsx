"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type SyntheticEvent,
} from "react";
import { invitationConfig, type VideoVariant } from "@/config/invitation";
import {
  getContainRect,
  getCoverRect,
  type Rect,
  type Size,
} from "@/lib/geometry";
import { withBasePath } from "@/lib/paths";
import ActionButtons from "./ActionButtons";
import FlowerHotspot from "./FlowerHotspot";
import HintCallout from "./HintCallout";
import InvitationModal from "./InvitationModal";
import PetalBurst from "./PetalBurst";
import VideoStage from "./VideoStage";

type Phase = "intro" | "ended" | "menu";
type Burst = { x: number; y: number; size: number; key: number };

/** Proporción inicial del fondo del menú (se actualiza al cargar la imagen real). */
const MENU_FALLBACK_SIZE: Size = { width: 1452, height: 2520 };

/**
 * En celulares en vertical se usa el video vertical HD; en el resto
 * (desktop, tablets y pantallas horizontales) se usa el video original 16:9.
 */
const MOBILE_VIDEO_QUERY = "(max-width: 640px) and (orientation: portrait)";

/**
 * Flujo completo de la invitación:
 *  1. intro: video a pantalla completa (autoplay; si el navegador lo bloquea, botón para comenzar).
 *  2. ended: aviso arriba a la derecha + flor clickeable sobre el último cuadro.
 *  3. menu: al presionar la flor se muestra la imagen del menú completa, a escala,
 *     y aparecen los 3 botones con forma de flor alternados derecha / izquierda / derecha.
 */
export default function InvitationExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("intro");
  const [videoVariant, setVideoVariant] = useState<VideoVariant | null>(null);
  const [viewport, setViewport] = useState<Size>({ width: 0, height: 0 });
  const [mediaSize, setMediaSize] = useState<Size>({ width: 16, height: 9 });
  const [menuImageSize, setMenuImageSize] = useState<Size>(MENU_FALLBACK_SIZE);
  const [compact, setCompact] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [burst, setBurst] = useState<Burst | null>(null);

  // Tamaño real del escenario (para alinear la flor con el video) y layout compacto.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const update = () => {
      const rect = root.getBoundingClientRect();
      setViewport((prev) =>
        prev.width === rect.width && prev.height === rect.height
          ? prev
          : { width: rect.width, height: rect.height },
      );
      setCompact(window.innerWidth <= 720 || window.innerHeight < 500);
      setVideoVariant(
        window.matchMedia(MOBILE_VIDEO_QUERY).matches ? "mobile" : "desktop",
      );
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(root);
    window.addEventListener("orientationchange", update);

    return () => {
      observer.disconnect();
      window.removeEventListener("orientationchange", update);
    };
  }, []);

  const handleEnded = useCallback(() => {
    setPhase((current) => (current === "intro" ? "ended" : current));
  }, []);

  const handleMediaSize = useCallback((size: Size) => {
    setMediaSize((prev) =>
      prev.width === size.width && prev.height === size.height ? prev : size,
    );
  }, []);

  const handleMenuImageLoad = (event: SyntheticEvent<HTMLImageElement>) => {
    const image = event.currentTarget;
    if (image.naturalWidth && image.naturalHeight) {
      setMenuImageSize((prev) =>
        prev.width === image.naturalWidth && prev.height === image.naturalHeight
          ? prev
          : { width: image.naturalWidth, height: image.naturalHeight },
      );
    }
  };

  useEffect(() => {
    if (!burst) return;
    const timeout = window.setTimeout(() => setBurst(null), 950);
    return () => window.clearTimeout(timeout);
  }, [burst]);

  // Rectángulo que ocupa el video + zona clickeable de la flor.
  //  - mobile: object-fit: cover a pantalla completa (video vertical)
  //  - desktop: object-fit: contain (video 16:9 completo, a escala)
  const activeVideo = invitationConfig.video[videoVariant ?? "desktop"];
  const flower = activeVideo.flower;
  const videoRect =
    videoVariant === "mobile"
      ? getCoverRect(viewport, mediaSize)
      : getContainRect(viewport, mediaSize);
  const hotspot = {
    x: videoRect.left + (flower.x / 100) * videoRect.width,
    y: videoRect.top + (flower.y / 100) * videoRect.height,
    size: (flower.diameter / 100) * videoRect.width,
  };

  // Rectángulo que ocupa la imagen del menú con object-fit: contain (a escala)
  // y tamaño de los botones en relación con esa imagen.
  const menuRect: Rect = getContainRect(viewport, menuImageSize);
  const blobSize = Math.max(
    112,
    Math.min(menuRect.width * 0.46, viewport.height * 0.27, 256),
  );

  const handleFlowerClick = () => {
    if (phase !== "ended") return;
    setBurst({
      x: hotspot.x,
      y: hotspot.y,
      size: hotspot.size,
      key: Date.now(),
    });
    setPhase("menu");
  };

  return (
    <main
      ref={rootRef}
      className={`experience${compact ? " experience--compact" : ""}`}
    >
      {videoVariant ? (
        <VideoStage
          key={videoVariant}
          variant={videoVariant}
          onEnded={handleEnded}
          onMediaSize={handleMediaSize}
        />
      ) : null}

      {phase === "ended" ? (
        <>
          {/* La flor clickeable se recorta al área visible del video. */}
          <div
            className="hotspot-layer"
            style={{
              left: videoRect.left,
              top: videoRect.top,
              width: videoRect.width,
              height: videoRect.height,
            }}
          >
            <FlowerHotspot
              x={(flower.x / 100) * videoRect.width}
              y={(flower.y / 100) * videoRect.height}
              size={(flower.diameter / 100) * videoRect.width}
              onClick={handleFlowerClick}
              label={invitationConfig.hint.ariaLabel}
            />
          </div>
          <HintCallout />
        </>
      ) : null}

      {phase === "menu" ? (
        <div className="menu-stage">
          {/* Copia desenfocada que rellena los bordes sin deformar la imagen */}
          <img
            className="menu-stage__backdrop"
            src={withBasePath(invitationConfig.menu.background)}
            alt=""
            aria-hidden="true"
            draggable={false}
          />
          {/* Imagen completa, a escala (object-fit: contain) */}
          <img
            className="menu-stage__bg"
            src={withBasePath(invitationConfig.menu.background)}
            alt=""
            draggable={false}
            onLoad={handleMenuImageLoad}
          />
        </div>
      ) : null}

      {burst ? (
        <PetalBurst
          key={burst.key}
          x={burst.x}
          y={burst.y}
          reach={Math.max(110, Math.min(280, burst.size * 0.6))}
        />
      ) : null}

      {phase === "menu" ? (
        <ActionButtons
          menuRect={menuRect}
          blobSize={blobSize}
          onOpenInvitation={() => setModalOpen(true)}
        />
      ) : null}

      <InvitationModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </main>
  );
}
