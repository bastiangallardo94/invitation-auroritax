"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { invitationConfig } from "@/config/invitation";
import { getCoverRect, type Size } from "@/lib/geometry";
import { withBasePath } from "@/lib/paths";
import ActionButtons from "./ActionButtons";
import FlowerHotspot from "./FlowerHotspot";
import HintCallout from "./HintCallout";
import InvitationModal from "./InvitationModal";
import PetalBurst from "./PetalBurst";
import VideoStage from "./VideoStage";

type Phase = "intro" | "ended" | "menu";
type Burst = { x: number; y: number; size: number; key: number };

/**
 * Flujo completo de la invitación:
 *  1. intro: video a pantalla completa (autoplay; si el navegador lo bloquea, botón para comenzar).
 *  2. ended: aviso arriba a la derecha + flor clickeable sobre el último cuadro.
 *  3. menu: al presionar la flor aparecen los 3 botones alrededor del centro.
 */
export default function InvitationExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("intro");
  const [viewport, setViewport] = useState<Size>({ width: 0, height: 0 });
  const [mediaSize, setMediaSize] = useState<Size>({ width: 16, height: 9 });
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

  useEffect(() => {
    if (!burst) return;
    const timeout = window.setTimeout(() => setBurst(null), 950);
    return () => window.clearTimeout(timeout);
  }, [burst]);

  // Rectángulo que ocupa el video con object-fit: cover + zona de la flor.
  const flower = invitationConfig.video.flower;
  const videoRect = getCoverRect(viewport, mediaSize);
  const hotspot = {
    x: videoRect.left + (flower.x / 100) * videoRect.width,
    y: videoRect.top + (flower.y / 100) * videoRect.height,
    size: (flower.diameter / 100) * videoRect.width,
  };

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
      <VideoStage onEnded={handleEnded} onMediaSize={handleMediaSize} />

      {phase === "ended" ? (
        <>
          <FlowerHotspot
            x={hotspot.x}
            y={hotspot.y}
            size={hotspot.size}
            onClick={handleFlowerClick}
            label={invitationConfig.hint.ariaLabel}
          />
          <HintCallout />
        </>
      ) : null}

      {phase === "menu" ? (
        <div className="menu-stage">
          <img
            className="menu-stage__bg"
            src={withBasePath(invitationConfig.menu.background)}
            alt=""
            draggable={false}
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
        <ActionButtons onOpenInvitation={() => setModalOpen(true)} />
      ) : null}

      <InvitationModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </main>
  );
}
