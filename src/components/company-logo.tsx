/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";

const logoAppearance: Record<string, { background: string; scale: number }> = {
  "/miraivant-logo.png": { background: "#ffffff", scale: 1.75 },
  "/coforge-logo.png": { background: "#092140", scale: 1 },
  "/rise-logo.png": { background: "#ffffff", scale: 1 },
};

export function CompanyLogo({ src, name }: { src: string; name: string }) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const appearance = logoAppearance[src];
  const initials = name
    .split(/[\s-]+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("");

  return (
    <span
      className="relative flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full border bg-white shadow ring-2 ring-border md:size-10"
      style={{ backgroundColor: appearance?.background }}
      aria-hidden="true"
    >
      {src && failedSrc !== src ? (
        <img
          src={src}
          alt=""
          width={200}
          height={200}
          className={appearance ? "size-full object-cover" : "size-full object-contain p-1.5"}
          style={appearance ? { transform: `scale(${appearance.scale})` } : undefined}
          onError={() => setFailedSrc(src)}
        />
      ) : (
        <span className="text-sm font-semibold text-slate-700">{initials}</span>
      )}
    </span>
  );
}
