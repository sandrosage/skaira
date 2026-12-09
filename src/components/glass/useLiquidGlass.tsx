"use client";

import { type CSSProperties, useEffect, useId, useRef, useState } from "react";

// Liquid glass lensing for one element (Chromium only, html.refract).
// Builds an SVG displacement map that matches the element's exact size:
// the centre stays neutral (content behind is not distorted), only a bezel
// along the edges bends the backdrop, like the rim of a thick glass pane.
// Other browsers keep the frosted fallback from globals.css.

function displacementMap(w: number, h: number, bezel: number) {
  const bx = Math.min(0.45, bezel / w);
  const by = Math.min(0.45, bezel / h);
  // R encodes horizontal, G vertical displacement; 128 = no displacement.
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
<defs>
<linearGradient id="x" x1="0" x2="1" y1="0" y2="0">
<stop offset="0" stop-color="rgb(0,0,0)"/><stop offset="${bx}" stop-color="rgb(128,0,0)"/>
<stop offset="${1 - bx}" stop-color="rgb(128,0,0)"/><stop offset="1" stop-color="rgb(255,0,0)"/>
</linearGradient>
<linearGradient id="y" x1="0" x2="0" y1="0" y2="1">
<stop offset="0" stop-color="rgb(0,0,0)"/><stop offset="${by}" stop-color="rgb(0,128,0)"/>
<stop offset="${1 - by}" stop-color="rgb(0,128,0)"/><stop offset="1" stop-color="rgb(0,255,0)"/>
</linearGradient>
</defs>
<rect width="${w}" height="${h}" fill="url(#x)"/>
<rect width="${w}" height="${h}" fill="url(#y)" style="mix-blend-mode:screen"/>
</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export function useLiquidGlass<T extends HTMLElement>({ bezel = 14, strength = 36 } = {}) {
  const ref = useRef<T>(null);
  const filterId = `lg-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !document.documentElement.classList.contains("refract")) return;
    const ro = new ResizeObserver(() => {
      const w = Math.round(el.offsetWidth);
      const h = Math.round(el.offsetHeight);
      setSize((s) => (s && s.w === w && s.h === h ? s : { w, h }));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const style = size ? ({ ["--lg-filter" as string]: `url(#${filterId})` } as CSSProperties) : undefined;

  const defs = size ? (
    <svg aria-hidden="true" focusable="false" width="0" height="0" style={{ position: "absolute" }}>
      <filter
        id={filterId}
        x="0"
        y="0"
        width={size.w}
        height={size.h}
        filterUnits="userSpaceOnUse"
        primitiveUnits="userSpaceOnUse"
        colorInterpolationFilters="sRGB"
      >
        <feImage
          href={displacementMap(size.w, size.h, bezel)}
          x="0"
          y="0"
          width={size.w}
          height={size.h}
          preserveAspectRatio="none"
          result="map"
        />
        <feGaussianBlur in="map" stdDeviation={bezel / 4} result="soft" />
        <feDisplacementMap in="SourceGraphic" in2="soft" scale={strength} xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  ) : null;

  return { ref, style, defs };
}
