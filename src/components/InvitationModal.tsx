"use client";

import { useEffect, useRef, useState } from "react";
import { invitationConfig } from "@/config/invitation";
import { withBasePath } from "@/lib/paths";
import { CloseIcon } from "./icons";

type InvitationModalProps = {
  open: boolean;
  onClose: () => void;
};

/**
 * Modal con la imagen de la invitación. Usa <dialog> nativo: atrapa el foco,
 * cierra con Escape y con clic en el fondo.
 */
export default function InvitationModal({ open, onClose }: InvitationModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      setImageFailed(false);
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Fallback de "light dismiss" (clic fuera) para navegadores sin `closedby`.
  // En los que sí lo soportan, el atributo closedby="any" lo resuelve solo.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !open) return;
    if ("closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (event: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const handlePointerDown = (event: PointerEvent) => {
      pressedOutside = isOutside(event);
    };
    const handlePointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutside(event)) dialog.close();
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="invitation-dialog"
      aria-labelledby="invitation-modal-title"
      onClose={onClose}
      {...({ closedby: "any" } as Record<string, string>)}
    >
      <div className="invitation-modal">
        <h1 id="invitation-modal-title" className="sr-only">
          Invitación de {invitationConfig.eventName}
        </h1>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Cerrar invitación"
        >
          <CloseIcon />
        </button>
        <div className="invitation-modal__frame">
          {imageFailed ? (
            <div className="invitation-modal__missing" role="status">
              <strong>No se encontró la imagen</strong>
              <span>
                Agrega tu invitación en{" "}
                <code>public{invitationConfig.invitation.image}</code>
              </span>
            </div>
          ) : (
            <img
              className="invitation-modal__image"
              src={withBasePath(invitationConfig.invitation.image)}
              alt={invitationConfig.invitation.alt}
              draggable={false}
              decoding="async"
              onError={() => setImageFailed(true)}
            />
          )}
        </div>
      </div>
    </dialog>
  );
}
