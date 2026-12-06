"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/*
 * Cursor trail for the footer, based on the GSAP "Cursor Trail" demo:
 * moving the mouse over the footer drops little shapes that pop in, spin and fall.
 * The shapes are our own (site colours), not the demo's images.
 */

const COLORS = ["#5646e9", "#302492", "#b1a7ff", "#20212a"];

// Simple shapes drawn in a 24×24 box
const SHAPES = [
  <path key="plus" d="M10 2h4v8h8v4h-8v8h-4v-8H2v-4h8z" />,
  <circle key="dot" cx="12" cy="12" r="10" />,
  <path key="ring" d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10z" fillRule="evenodd" />,
  <path key="star" d="M12 1l2.9 7.6L23 9.3l-6.1 5.3L18.8 23 12 18.6 5.2 23l1.9-8.4L1 9.3l8.1-.7z" />,
  <path key="spark" d="M12 0c.7 6 5.3 10.6 12 12-6.7 1.4-11.3 6-12 12-.7-6-5.3-10.6-12-12C6.7 10.6 11.3 6 12 0z" />,
  <rect key="square" x="3" y="3" width="18" height="18" rx="4" />,
];

const COUNT = 18; // pool of shapes, reused in turn
const GAP = 100; // px the mouse must travel before the next shape drops

export default function FooterTrail({ targetId = "contact" }: { targetId?: string }) {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)");
    const target = document.getElementById(targetId);
    const layer = layerRef.current;
    if (!target || !layer || reduced.matches || !finePointer.matches) return;

    const items = gsap.utils.toArray<HTMLElement>(layer.children);
    const wrap = gsap.utils.wrap(0, items.length);
    let index = 0;
    let inside = false;
    let mouse = { x: 0, y: 0 };
    let last = { x: 0, y: 0 };

    const drop = () => {
      const el = items[wrap(index++)];
      gsap.killTweensOf(el);
      gsap.set(el, { clearProps: "all" });
      gsap.set(el, { opacity: 1, left: mouse.x, top: mouse.y, xPercent: -50, yPercent: -50 });
      gsap
        .timeline({ defaults: { duration: 1 } })
        .from(el, { opacity: 0, scale: 0, ease: "elastic.out(1,0.3)" })
        .to(el, { rotation: "random([-360, 360])" }, "<")
        .to(el, { y: "120vh", ease: "back.in(.4)", duration: 1 }, 0);
    };

    const tick = () => {
      if (!inside) return;
      if (Math.hypot(last.x - mouse.x, last.y - mouse.y) > GAP) {
        drop();
        last = { ...mouse };
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      mouse = { x: e.clientX, y: e.clientY };
    };
    const onEnter = (e: PointerEvent) => {
      inside = true;
      mouse = { x: e.clientX, y: e.clientY };
      last = { ...mouse };
    };
    const onLeave = () => {
      inside = false;
    };

    target.addEventListener("pointermove", onMove, { passive: true });
    target.addEventListener("pointerenter", onEnter);
    target.addEventListener("pointerleave", onLeave);
    gsap.ticker.add(tick);

    return () => {
      target.removeEventListener("pointermove", onMove);
      target.removeEventListener("pointerenter", onEnter);
      target.removeEventListener("pointerleave", onLeave);
      gsap.ticker.remove(tick);
      gsap.killTweensOf(items);
    };
  }, [targetId]);

  return (
    <div ref={layerRef} className="footer-trail" aria-hidden="true">
      {Array.from({ length: COUNT }, (_, i) => (
        <svg key={i} className="trail-shape" viewBox="0 0 24 24" fill={COLORS[i % COLORS.length]}>
          {SHAPES[i % SHAPES.length]}
        </svg>
      ))}
    </div>
  );
}
