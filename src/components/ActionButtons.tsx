"use client";

import { useId, type CSSProperties, type ReactNode } from "react";
import {
  getMapsUrl,
  getWhatsAppUrl,
  invitationConfig,
  type Point,
} from "@/config/invitation";
import type { Rect } from "@/lib/geometry";
import { BLOB_PATH } from "./flowerBlobPath";
import { ChatIcon, EnvelopeIcon, PinIcon } from "./icons";

type ActionButtonsProps = {
  menuRect: Rect;
  blobSize: number;
  onOpenInvitation: () => void;
};

type ActionItem = {
  id: "invitation" | "location" | "rsvp";
  label: string;
  lines: string[];
  tone: "pink" | "purple" | "green";
  icon: ReactNode;
  delayMs: number;
  floatDelayMs: number;
};

const ACTIONS: ActionItem[] = [
  {
    id: "invitation",
    label: "Invitación",
    lines: ["Invitación"],
    tone: "pink",
    icon: <EnvelopeIcon />,
    delayMs: 160,
    floatDelayMs: 0,
  },
  {
    id: "location",
    label: "Ubicación",
    lines: ["Ubicación"],
    tone: "purple",
    icon: <PinIcon />,
    delayMs: 300,
    floatDelayMs: 700,
  },
  {
    id: "rsvp",
    label: "Confirmar Asistencia",
    lines: ["Confirmar", "Asistencia"],
    tone: "green",
    icon: <ChatIcon />,
    delayMs: 440,
    floatDelayMs: 1400,
  },
];

/** Flor amarilla de 8 pétalos (forma de los botones), sin fondo. */
function FlowerBlob() {
  const gradientId = `blob-gold-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <svg
      className="action-btn__blob"
      viewBox="0 0 1000 1000"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFD964" />
          <stop offset="0.52" stopColor="#F7C447" />
          <stop offset="1" stopColor="#EDB02E" />
        </linearGradient>
      </defs>
      {/* Borde inferior para dar profundidad */}
      <path d={BLOB_PATH} fill="#B87A12" transform="translate(0 30)" />
      {/* Flor principal */}
      <path
        d={BLOB_PATH}
        fill={`url(#${gradientId})`}
        stroke="#FFE9A6"
        strokeWidth="10"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Tres botones con forma de flor amarilla, ordenados en vertical y alternados
 * derecha / izquierda / derecha. Las posiciones (en % del área de la imagen
 * del menú, que se muestra completa y a escala) se ajustan en
 * src/config/invitation.ts (buttons).
 */
export default function ActionButtons({
  menuRect,
  blobSize,
  onOpenInvitation,
}: ActionButtonsProps) {
  const menuStyle = { "--blob-size": `${blobSize}px` } as CSSProperties;

  return (
    <nav
      className="action-menu"
      aria-label="Opciones de la invitación"
      style={menuStyle}
    >
      {ACTIONS.map((action) => {
        const position: Point = invitationConfig.buttons[action.id];
        const centerX = menuRect.left + (position.x / 100) * menuRect.width;
        const centerY = menuRect.top + (position.y / 100) * menuRect.height;
        const slotStyle = {
          left: centerX,
          top: centerY,
          "--slot-delay": `${action.delayMs}ms`,
          "--float-delay": `${action.floatDelayMs}ms`,
        } as CSSProperties;

        const content = (
          <>
            <FlowerBlob />
            <span className="action-btn__content">
              <span className="action-btn__icon" aria-hidden="true">
                {action.icon}
              </span>
              <span className="action-btn__label">
                {action.lines.map((line, index) => (
                  <span key={line} className="action-btn__line">
                    {line}
                    {index < action.lines.length - 1 ? " " : ""}
                  </span>
                ))}
              </span>
            </span>
          </>
        );

        const buttonClass = `action-btn action-btn--${action.tone}`;

        return (
          <div key={action.id} className="action-slot" style={slotStyle}>
            <div className="action-float">
              {action.id === "invitation" ? (
                <button
                  type="button"
                  className={buttonClass}
                  onClick={onOpenInvitation}
                  aria-label={action.label}
                >
                  {content}
                </button>
              ) : (
                <a
                  className={buttonClass}
                  href={
                    action.id === "location" ? getMapsUrl() : getWhatsAppUrl()
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={action.label}
                >
                  {content}
                </a>
              )}
            </div>
          </div>
        );
      })}
    </nav>
  );
}
