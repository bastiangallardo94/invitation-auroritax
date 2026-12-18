"use client";

import { useCallback, useEffect, useRef, useState, type SyntheticEvent } from "react";
import { invitationConfig } from "@/config/invitation";
import type { Size } from "@/lib/geometry";
import { withBasePath } from "@/lib/paths";
import { PlayIcon, SoundIcon } from "./icons";

type VideoStageProps = {
  onEnded: () => void;
  onMediaSize: (size: Size) => void;
};

/**
 * Video local a pantalla completa (object-fit: cover).
 * - Intenta reproducir automáticamente con sonido.
 * - Si el navegador bloquea el autoplay, muestra un botón "Toca para comenzar".
 * - Si el video no existe o falla, usa una imagen de respaldo y avanza solo.
 */
export default function VideoStage({ onEnded, onMediaSize }: VideoStageProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [blocked, setBlocked] = useState(false);
  const [failed, setFailed] = useState(false);

  const fail = useCallback(() => {
    setBlocked(false);
    setFailed(true);
  }, []);

  const tryPlay = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;

    try {
      video.muted = false;
      await video.play();
      setBlocked(false);
    } catch (error) {
      if (video.error) {
        fail();
        return;
      }
      const name = error instanceof DOMException ? error.name : "";
      // AbortError ocurre cuando play() se interrumpe (p. ej. StrictMode en dev).
      if (name !== "AbortError") setBlocked(true);
    }
  }, [fail]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || failed) return;

    // El error de carga puede ocurrir antes de que React hidrate, así que
    // escuchamos el evento nativo y además revisamos si ya falló.
    const handleError = () => fail();
    video.addEventListener("error", handleError);
    if (video.error) {
      fail();
      return () => video.removeEventListener("error", handleError);
    }

    void tryPlay();

    return () => {
      video.removeEventListener("error", handleError);
      video.pause();
    };
  }, [failed, fail, tryPlay]);

  // Si el video no está disponible, se muestra la imagen final y se avanza solo.
  useEffect(() => {
    if (!failed) return;
    const timeout = window.setTimeout(onEnded, invitationConfig.video.fallbackDelayMs);
    return () => window.clearTimeout(timeout);
  }, [failed, onEnded]);

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (video?.videoWidth && video.videoHeight) {
      onMediaSize({ width: video.videoWidth, height: video.videoHeight });
    }
  };

  const handleFallbackLoad = (event: SyntheticEvent<HTMLImageElement>) => {
    const image = event.currentTarget;
    if (image.naturalWidth && image.naturalHeight) {
      onMediaSize({ width: image.naturalWidth, height: image.naturalHeight });
    }
  };

  return (
    <div className="video-stage">
      {failed ? (
        <img
          className="video-stage__media"
          src={withBasePath(invitationConfig.video.fallbackImage)}
          alt=""
          draggable={false}
          onLoad={handleFallbackLoad}
        />
      ) : (
        <video
          ref={videoRef}
          className="video-stage__media"
          src={withBasePath(invitationConfig.video.src)}
          poster={withBasePath(invitationConfig.video.poster)}
          playsInline
          preload="auto"
          controls={false}
          disablePictureInPicture
          tabIndex={-1}
          aria-label={`Video de la invitación de ${invitationConfig.eventName}`}
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={onEnded}
        />
      )}

      {blocked && !failed ? (
        <div
          className="start-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="start-title"
        >
          <div className="start-card">
            <span className="start-card__kicker">
              Invitación de {invitationConfig.eventName}
            </span>
            <h1 id="start-title" className="start-card__title">
              ¡Bienvenidos!
            </h1>
            <p className="start-card__text">
              Presiona el botón para comenzar
            </p>
            <button
              type="button"
              className="start-button"
              onClick={() => void tryPlay()}
              autoFocus
            >
              <span className="start-button__icon" aria-hidden="true">
                <PlayIcon />
              </span>
              Toca para comenzar
            </button>
            <p className="start-card__sound">
              <SoundIcon aria-hidden="true" />
              Con sonido
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
