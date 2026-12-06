"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { siBehance, siDribbble, siGithub } from "simple-icons";

// LinkedIn is not part of simple-icons, so its path is inlined here.
const LINKEDIN_PATH =
  "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z";

/*
 * Edit your profile links here.
 * TODO: replace the Behance and Dribbble placeholder URLs with your real profiles.
 */
export const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/devender-singh-ux/", path: LINKEDIN_PATH },
  { label: "Behance", href: "https://www.behance.net/yourhandle", path: siBehance.path },
  { label: "Dribbble", href: "https://dribbble.com/yourhandle", path: siDribbble.path },
  { label: "GitHub", href: "https://github.com/devendersinghuxui", path: siGithub.path },
];

// Magnetic hover, from GSAP's "Dynamic tweens" demo (magnetic only, overwrite: true):
// the button is pulled toward the cursor, the icon a little less, and both spring back on leave.
const STRENGTH = 0.4;
const ICON_STRENGTH = 0.24;

export default function SocialLinks({ className = "" }: { className?: string }) {
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const cleanups = Array.from(list.querySelectorAll<HTMLLIElement>("li")).map((zone) => {
      const btn = zone.querySelector<HTMLElement>("a");
      const icon = zone.querySelector<HTMLElement>(".social-icon");
      if (!btn || !icon) return () => {};

      const onMove = (e: PointerEvent) => {
        const rect = zone.getBoundingClientRect();
        const x = gsap.utils.mapRange(rect.left, rect.right, -rect.width / 2, rect.width / 2, e.clientX);
        const y = gsap.utils.mapRange(rect.top, rect.bottom, -rect.height / 2, rect.height / 2, e.clientY);
        gsap.to(btn, { x: x * STRENGTH, y: y * STRENGTH, duration: 0.4, ease: "power2.out", overwrite: true });
        gsap.to(icon, { x: x * ICON_STRENGTH, y: y * ICON_STRENGTH, duration: 0.4, ease: "power2.out", overwrite: true });
      };
      const onLeave = () => {
        gsap.to([btn, icon], { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1,0.4)", overwrite: true });
      };

      zone.addEventListener("pointermove", onMove);
      zone.addEventListener("pointerleave", onLeave);
      return () => {
        zone.removeEventListener("pointermove", onMove);
        zone.removeEventListener("pointerleave", onLeave);
        gsap.killTweensOf([btn, icon]);
      };
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <ul ref={listRef} className={`social-links ${className}`} aria-label="Social profiles">
      {SOCIAL_LINKS.map((s) => (
        <li key={s.label}>
          <a href={s.href} target="_blank" rel="noreferrer" aria-label={`${s.label} (opens in new tab)`}>
            {/* Two copies of the icon: on hover the first slides out and the second slides in */}
            <span className="social-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
                <path d={s.path} />
              </svg>
              <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
                <path d={s.path} />
              </svg>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
