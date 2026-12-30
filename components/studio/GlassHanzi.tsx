"use client";

import { useEffect, useRef } from "react";

const SIZE = 360;

function canvas(width: number, height: number): HTMLCanvasElement {
  const node = document.createElement("canvas");
  node.width = width;
  node.height = height;
  return node;
}

/**
 * Прозрачные иероглифы, которые преломляют видео под собой. Смещение задаёт
 * карта, посчитанная из размытого контура знака. Где браузер не умеет
 * фильтр-смещение в backdrop-filter, остаётся обычное матовое стекло.
 */
export default function GlassHanzi({ text, label, className }: { text: string; label: string; className: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let cancelled = false;

    void document.fonts.load('600 100px "Studio Round"', text).then(() => {
      if (cancelled) return;
      const glyphs = [...text];
      const height = SIZE;
      const width = SIZE * glyphs.length;
      const shape = canvas(width, height);
      const shapeCtx = shape.getContext("2d", { willReadFrequently: true });
      const blurred = canvas(width, height);
      const blurredCtx = blurred.getContext("2d", { willReadFrequently: true });
      const shine = canvas(width, height);
      const shineCtx = shine.getContext("2d");
      if (!shapeCtx || !blurredCtx || !shineCtx) return;

      shapeCtx.font = `600 ${height * 0.94}px "Studio Round"`;
      shapeCtx.textAlign = "center";
      shapeCtx.textBaseline = "middle";
      glyphs.forEach((glyph, index) => shapeCtx.fillText(glyph, height * (index + 0.5), height * 0.53));
      // WebKit без Canvas filter тоже должен получить плавный скос по краям.
      // Рисуем сам знак за границей, а его размытую тень — внутри холста.
      const canFilter = typeof blurredCtx.filter === "string";
      if (canFilter) {
        blurredCtx.filter = "blur(7px)";
        blurredCtx.drawImage(shape, 0, 0);
      } else {
        blurredCtx.shadowColor = "#000";
        blurredCtx.shadowBlur = 14;
        blurredCtx.shadowOffsetX = width;
        blurredCtx.drawImage(shape, -width, 0);
      }

      const solid = shapeCtx.getImageData(0, 0, width, height).data;
      const soft = blurredCtx.getImageData(0, 0, width, height).data;
      const useRefraction = canFilter && window.matchMedia("(min-width: 761px) and (pointer: fine)").matches;
      const map = useRefraction ? canvas(width, height) : null;
      const mapCtx = map?.getContext("2d");
      const mapData = mapCtx?.createImageData(width, height);
      const shineData = shineCtx.createImageData(width, height);
      const row = width * 4;
      for (let y = 1; y < height - 1; y += 1) {
        for (let x = 1; x < width - 1; x += 1) {
          const k = (y * width + x) * 4;
          const gx = (soft[k + 7] - soft[k - 1]) / 255;
          const gy = (soft[k + 3 + row] - soft[k + 3 - row]) / 255;
          const slope = Math.hypot(gx, gy);
          if (mapData) {
            mapData.data[k] = 128 + gx * 1500;
            mapData.data[k + 1] = 128 + gy * 1500;
            mapData.data[k + 2] = 128;
            mapData.data[k + 3] = 255;
          }
          const alpha = solid[k + 3] / 255;
          if (!alpha) continue;
          const edge = Math.min(1, slope * 11);
          const light = slope ? (gx * 0.62 + gy * 0.78) / slope : 0;
          const front = Math.max(0, light) ** 2 * edge;
          const back = Math.max(0, -light) ** 3 * edge * 0.75;
          shineData.data[k] = 255;
          shineData.data[k + 1] = 255;
          shineData.data[k + 2] = 255;
          shineData.data[k + 3] = alpha * 255 * Math.min(0.96, 0.13 + front * 0.95 + back + edge * 0.12);
        }
      }
      shineCtx.putImageData(shineData, 0, 0);

      const lens = document.createElement("span");
      const mask = `url(${shape.toDataURL()}) 0 0/100% 100%`;
      lens.style.cssText = "position:absolute;inset:0";
      lens.style.setProperty("-webkit-mask", mask);
      lens.style.setProperty("mask", mask);
      if (map && mapCtx && mapData) {
        mapCtx.putImageData(mapData, 0, 0);
        const box = node.getBoundingClientRect();
        node.innerHTML =
          `<svg width="0" height="0" style="position:absolute"><filter id="cs-glass" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">` +
          `<feImage href="${map.toDataURL()}" x="0" y="0" width="${box.width}" height="${box.height}" preserveAspectRatio="none" result="m"/>` +
          `<feGaussianBlur in="SourceGraphic" stdDeviation="1.6"/><feDisplacementMap in2="m" scale="${box.height * 0.2}" xChannelSelector="R" yChannelSelector="G"/></filter></svg>`;
        lens.style.setProperty("--refraction", "url(#cs-glass) saturate(1.45) brightness(1.18)");
      }
      shine.style.cssText = "position:absolute;inset:0;width:100%;height:100%";
      node.append(lens, shine);
    });

    return () => {
      cancelled = true;
      node.replaceChildren();
    };
  }, [text]);

  return <div ref={ref} role="img" aria-label={label} className={className} />;
}
