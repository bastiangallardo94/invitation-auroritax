"use client";

import type { CSSProperties } from "react";

type PetalBurstProps = {
  x: number;
  y: number;
  reach: number;
};

const COLORS = ["#FF6FAE", "#FFD23F", "#B853FA", "#35BEE6", "#FFFFFF", "#7ADB6C"];
const PETAL_COUNT = 14;

const PETALS = Array.from({ length: PETAL_COUNT }, (_, index) => {
  const angle = (index / PETAL_COUNT) * Math.PI * 2 + (index % 2 === 0 ? -0.12 : 0.16);
  return {
    angle,
    distance: 0.55 + (index % 4) * 0.16,
    rotation: (index * 57) % 360,
    color: COLORS[index % COLORS.length],
    delay: (index % 3) * 25,
  };
});

/** Pequeña explosión de pétalos al presionar la flor. */
export default function PetalBurst({ x, y, reach }: PetalBurstProps) {
  return (
    <div className="petal-burst" style={{ left: x, top: y }} aria-hidden="true">
      {PETALS.map((petal, index) => {
        const dx = Math.cos(petal.angle) * reach * petal.distance;
        const dy = Math.sin(petal.angle) * reach * petal.distance + 26;
        const style = {
          "--dx": `${dx}px`,
          "--dy": `${dy}px`,
          "--rot": `${petal.rotation}deg`,
          "--delay": `${petal.delay}ms`,
          backgroundColor: petal.color,
        } as CSSProperties;

        return <span key={index} className="petal" style={style} />;
      })}
    </div>
  );
}
