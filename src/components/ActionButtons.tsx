"use client";

import type { CSSProperties, ReactNode } from "react";
import {
  getMapsUrl,
  getWhatsAppUrl,
  invitationConfig,
  type Point,
} from "@/config/invitation";
import { ChatIcon, EnvelopeIcon, PinIcon } from "./icons";

type ActionButtonsProps = {
  compact: boolean;
  onOpenInvitation: () => void;
};

type ActionItem = {
  id: "invitation" | "location" | "rsvp";
  label: string;
  tone: "pink" | "purple" | "green";
  icon: ReactNode;
  delayMs: number;
};

const ACTIONS: ActionItem[] = [
  {
    id: "invitation",
    label: "Invitación",
    tone: "pink",
    icon: <EnvelopeIcon />,
    delayMs: 140,
  },
  {
    id: "location",
    label: "Ubicación",
    tone: "purple",
    icon: <PinIcon />,
    delayMs: 270,
  },
  {
    id: "rsvp",
    label: "Confirmar Asistencia",
    tone: "green",
    icon: <ChatIcon />,
    delayMs: 400,
  },
];

function getPosition(id: ActionItem["id"], compact: boolean): Point {
  const position = invitationConfig.buttons[id];
  return compact ? position.compact : position.desktop;
}

/**
 * Tres botones que aparecen alrededor del centro al presionar la flor.
 * La forma es provisional; las posiciones se ajustan en src/config/invitation.ts
 */
export default function ActionButtons({
  compact,
  onOpenInvitation,
}: ActionButtonsProps) {
  return (
    <nav className="action-menu" aria-label="Opciones de la invitación">
      {ACTIONS.map((action) => {
        const position = getPosition(action.id, compact);
        const slotStyle = {
          left: `${position.x}%`,
          top: `${position.y}%`,
          "--slot-delay": `${action.delayMs}ms`,
        } as CSSProperties;

        const content = (
          <>
            <span className="action-btn__icon" aria-hidden="true">
              {action.icon}
            </span>
            <span className="action-btn__label">{action.label}</span>
          </>
        );

        const buttonClass = `action-btn action-btn--${action.tone}`;

        return (
          <div key={action.id} className="action-slot" style={slotStyle}>
            {action.id === "invitation" ? (
              <button
                type="button"
                className={buttonClass}
                onClick={onOpenInvitation}
              >
                {content}
              </button>
            ) : (
              <a
                className={buttonClass}
                href={action.id === "location" ? getMapsUrl() : getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                {content}
              </a>
            )}
          </div>
        );
      })}
    </nav>
  );
}
