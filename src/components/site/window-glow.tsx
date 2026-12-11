import { useEffect, useState } from "react";

const PHOTO = "/images/castle-cornet-night.jpg";
/** Matches the hero image's object-position so each light sits on a real window. */
const FOCUS_X = 0.68;
const FOCUS_Y = 0.5;

type Light = {
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
};

/**
 * Soft lights over the warm windows of the photograph. The picture file
 * is never altered; the glow is a layer on top, and it breathes.
 */
export function WindowGlow() {
  const [lights, setLights] = useState<Light[]>([]);

  useEffect(() => {
    const img = new Image();
    img.src = PHOTO;
    let alive = true;

    const place = () => {
      const host = document.querySelector("[data-castle]");
      if (!host || !img.naturalWidth) return;
      const width = host.clientWidth;
      const height = host.clientHeight;
      const scale = Math.max(width / img.naturalWidth, height / img.naturalHeight);
      const drawnW = img.naturalWidth * scale;
      const drawnH = img.naturalHeight * scale;
      const originX = (width - drawnW) * FOCUS_X;
      const originY = (height - drawnH) * FOCUS_Y;

      const sampleW = 160;
      const sampleH = Math.max(1, Math.round(sampleW * (img.naturalHeight / img.naturalWidth)));
      const sample = document.createElement("canvas");
      sample.width = sampleW;
      sample.height = sampleH;
      const sampleCtx = sample.getContext("2d", { willReadFrequently: true });
      if (!sampleCtx) return;
      sampleCtx.drawImage(img, 0, 0, sampleW, sampleH);
      const pixels = sampleCtx.getImageData(0, 0, sampleW, sampleH).data;

      const cell = 4;
      const buckets = new Map<string, { x: number; y: number; heat: number; n: number }>();
      for (let y = 0; y < sampleH; y += 2) {
        for (let x = 0; x < sampleW; x += 2) {
          const index = (y * sampleW + x) * 4;
          const red = pixels[index];
          const green = pixels[index + 1];
          const blue = pixels[index + 2];
          const lamp = red > 170 && blue < 100 && red > blue + 80 && green > 60 && green < red && red + green > 320;
          if (!lamp) continue;
          const key = `${Math.floor(x / cell)}:${Math.floor(y / cell)}`;
          const current = buckets.get(key);
          if (!current) buckets.set(key, { x, y, heat: red, n: 1 });
          else {
            current.n += 1;
            if (red > current.heat) {
              current.heat = red;
              current.x = x;
              current.y = y;
            }
          }
        }
      }

      if (!alive) return;
      setLights(
        [...buckets.values()].map((bucket, index) => {
          const imageX = (bucket.x / sampleW) * img.naturalWidth;
          const imageY = (bucket.y / sampleH) * img.naturalHeight;
          return {
            x: ((originX + imageX * scale) / width) * 100,
            y: ((originY + imageY * scale) / height) * 100,
            size: (28 + Math.min(bucket.n, 6) * 8) * scale,
            delay: (index % 8) * -0.45,
            duration: 2.6 + (index % 5) * 0.45,
          };
        }),
      );
    };

    img.onload = place;
    if (img.complete && img.naturalWidth) place();
    window.addEventListener("resize", place);
    return () => {
      alive = false;
      window.removeEventListener("resize", place);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {lights.map((light, index) => (
        <span
          key={index}
          className="window-glow"
          style={{
            left: `${light.x}%`,
            top: `${light.y}%`,
            width: light.size,
            height: light.size,
            animationDelay: `${light.delay}s`,
            animationDuration: `${light.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
