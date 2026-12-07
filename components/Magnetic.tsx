"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";

/*
 * Magnetic hover, the same GSAP "Dynamic tweens" effect used on the social icons.
 * Wrap one CTA: the button is pulled toward the cursor and its label moves half as much,
 * then both spring back on leave. Off on touch screens and with "reduce motion".
 */
export default function Magnetic({ children, strength = 0.25 }: { children: ReactNode; strength?: number }) {
  const zoneRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const zone = zoneRef.current;
    if (!zone) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const btn = zone.querySelector<HTMLElement>("a, button");
    const label = btn?.querySelector<HTMLElement>(":scope > span");
    if (!btn) return;
    zone.classList.add("is-magnetic");

    const onMove = (e: PointerEvent) => {
      const r = zone.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      gsap.to(btn, { x: x * strength, y: y * strength, duration: 0.4, ease: "power2.out", overwrite: true });
      if (label) gsap.to(label, { x: x * strength * 0.5, y: y * strength * 0.5, duration: 0.4, ease: "power2.out", overwrite: true });
    };
    const onLeave = () => {
      gsap.to(label ? [btn, label] : btn, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1,0.4)", overwrite: true });
    };

    zone.addEventListener("pointermove", onMove);
    zone.addEventListener("pointerleave", onLeave);
    return () => {
      zone.removeEventListener("pointermove", onMove);
      zone.removeEventListener("pointerleave", onLeave);
      gsap.killTweensOf(label ? [btn, label] : btn);
      zone.classList.remove("is-magnetic");
    };
  }, [strength]);

  return (
    <span ref={zoneRef} className="magnetic-zone">
      {children}
    </span>
  );
}
