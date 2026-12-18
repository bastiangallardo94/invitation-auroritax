"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type SyntheticEvent,
} from "react";
import { invitationConfig, type VideoVariant } from "@/config/invitation";
import type { Size } from "@/lib/geometry";
import { withBasePath } from "@/lib/paths";
import { PlayIcon, SoundIcon } from "./icons";

type VideoStageProps = {
  variant: VideoVariant;
  onEnded: () => void;
  onMediaSize: (size: Size) => void;
};

/**
 * Video local a pantalla completa.
 * - variant "mobile": video vertical HD (608×1080) a pantalla completa con
 *   object-fit: cover, nítido y sin fondos desenfocados.
 * - variant "desktop": video original HD (1920×1080) completo y a escala
 *   (object-fit: contain); una copia muda y desenfocada rellena los bordes.
 * - Intenta reproducir automáticamente con sonido.
 * - Si el navegador bloquea el autoplay, muestra un botón "Toca para comenzar".
 * - Si el video no existe o falla, usa una imagen de respaldo y avanza solo.
 */
export default function VideoStage({
  variant,
  onEnded,
  onMediaSize,
}: VideoStageProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const backdropRef = useRef<HTMLVideoElement>(null);
  const [blocked, setBlocked] = useState(false);
  const [failed, setFailed] = useState(false);

  const isMobile = variant === "mobile";
  const videoConfig = invitationConfig.video[variant];

  const fail = useCallback(() => {
    setBlocked(false);
    setFailed(true);
  }, []);

  /** Mantiene el video de fondo (mudo y desenfocado) sincronizado con el principal. */
  const syncBackdrop = useCallback(() => {
    const video = videoRef.current;
    const backdrop = backdropRef.current;
    if (!video || !backdrop) return;

    backdrop.muted = true;
    if (video.paused || video.ended) {
      if (!backdrop.paused) backdrop.pause();
      return;
    }

    if (backdrop.paused) {
      void backdrop.play().catch(() => {});
    }
    if (backdrop.playbackRate !== video.playbackRate) {
      backdrop.playbackRate = video.playbackRate;
    }
    if (Math.abs(backdrop.currentTime - video.currentTime) > 0.25) {
      try {
        backdrop.currentTime = video.currentTime;
      } catch {
        // Si el navegador aún no permite seek, se reintenta en el siguiente timeupdate.
      }
    }
  }, []);

  const pauseBackdrop = useCallback(() => {
    backdropRef.current?.pause();
  }, []);

  const tryPlay = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;

    try {
      video.muted = false;
      await video.play();
      setBlocked(false);
      syncBackdrop();
    } catch (error) {
      pauseBackdrop();
      if (video.error) {
        fail();
        return;
      }
      const name = error instanceof DOMException ? error.name : "";
      // AbortError ocurre cuando play() se interrumpe (p. ej. StrictMode en dev).
      if (name !== "AbortError") setBlocked(true);
    }
  }, [fail, pauseBackdrop, syncBackdrop]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || failed) return;
    if (backdropRef.current) backdropRef.current.muted = true;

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
      backdropRef.current?.pause();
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

  const handleEnded = () => {
    // El fondo va sincronizado con el video principal, así que al terminar
    // ambos quedan en el último cuadro (el fondo, desenfocado).
    if (backdropRef.current && !backdropRef.current.paused) {
      backdropRef.current.pause();
    }
    onEnded();
  };

  const videoSrc = withBasePath(videoConfig.src);
  const posterSrc = withBasePath(videoConfig.poster);
  const fallbackSrc = withBasePath(videoConfig.fallbackImage);

  return (
    <div className={`video-stage video-stage--${variant}`}>
      {failed ? (
        <>
          {!isMobile ? (
            <img
              className="video-stage__backdrop"
              src={fallbackSrc}
              alt=""
              aria-hidden="true"
              draggable={false}
            />
          ) : null}
          <img
            className="video-stage__media"
            src={fallbackSrc}
            alt=""
            draggable={false}
            onLoad={handleFallbackLoad}
          />
        </>
      ) : (
        <>
          {/* En desktop: copia muda y desenfocada que rellena los bordes */}
          {!isMobile ? (
            <video
              ref={backdropRef}
              className="video-stage__backdrop"
              src={videoSrc}
              poster={posterSrc}
              muted
              playsInline
              preload="auto"
              tabIndex={-1}
              aria-hidden="true"
              disablePictureInPicture
            />
          ) : null}
          {/* Video principal (mobile: cover a pantalla completa / desktop: contain a escala) */}
          <video
            ref={videoRef}
            className="video-stage__media"
            src={videoSrc}
            poster={posterSrc}
            playsInline
            preload="auto"
            controls={false}
            disablePictureInPicture
            tabIndex={-1}
            aria-label={`Video de la invitación de ${invitationConfig.eventName}`}
            onLoadedMetadata={handleLoadedMetadata}
            onPlay={syncBackdrop}
            onPause={pauseBackdrop}
            onSeeked={syncBackdrop}
            onTimeUpdate={syncBackdrop}
            onEnded={handleEnded}
          />
        </>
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
