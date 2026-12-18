"use client";

import { SparkleIcon } from "./icons";

type FlowerHotspotProps = {
  x: number;
  y: number;
  size: number;
  onClick: () => void;
  label: string;
};

/**
 * Área clickeable sobre la flor del último cuadro del video.
 * Su posición y tamaño se calculan con el rectángulo real que ocupa el video
 * con object-fit: cover, por lo que queda alineada en cualquier pantalla.
 */
export default function FlowerHotspot({
  x,
  y,
  size,
  onClick,
  label,
}: FlowerHotspotProps) {
  return (
    <button
      type="button"
      className="flower-hotspot"
      style={{ left: x, top: y, width: size, height: size }}
      onClick={onClick}
      aria-label={label}
    >
      <span className="hotspot-aura" aria-hidden="true" />
      <span className="hotspot-ring hotspot-ring--outer" aria-hidden="true" />
      <span className="hotspot-ring hotspot-ring--inner" aria-hidden="true" />
      <SparkleIcon className="hotspot-sparkle hotspot-sparkle--1" />
      <SparkleIcon className="hotspot-sparkle hotspot-sparkle--2" />
      <SparkleIcon className="hotspot-sparkle hotspot-sparkle--3" />
      <SparkleIcon className="hotspot-sparkle hotspot-sparkle--4" />
    </button>
  );
}
