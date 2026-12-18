"use client";

import { invitationConfig } from "@/config/invitation";
import { ArrowDoodle, FlowerIcon } from "./icons";

/**
 * Marco de ayuda en la parte superior derecha que aparece al terminar el video
 * e indica que hay que hacer clic en la flor.
 */
export default function HintCallout() {
  const { title, subtitle } = invitationConfig.hint;

  return (
    <aside className="hint-callout" role="status" aria-live="polite">
      <div className="hint-card">
        <span className="hint-card__badge" aria-hidden="true">
          <FlowerIcon />
        </span>
        <span className="hint-card__copy">
          <strong className="hint-card__title">{title}</strong>
          <span className="hint-card__subtitle">{subtitle}</span>
        </span>
      </div>
      <span className="hint-arrow" aria-hidden="true">
        <ArrowDoodle className="hint-arrow__layer hint-arrow__layer--shadow" />
        <ArrowDoodle className="hint-arrow__layer hint-arrow__layer--front" />
      </span>
    </aside>
  );
}
