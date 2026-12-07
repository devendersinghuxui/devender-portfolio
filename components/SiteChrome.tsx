"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Check, Copy, Mail, Plus, X } from "lucide-react";
import FooterTrail from "@/components/FooterTrail";
import Magnetic from "@/components/Magnetic";
import ThemeToggle from "@/components/ThemeToggle";

const EMAIL = "devendersinghuxui@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/devender-singh-ux/";

/* Heading whose words slide up one by one when scrolled into view */
export function RevealHeading({
  children,
  as: Tag = "h2",
  className = "",
}: {
  children: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  return (
    <Tag className={`word-heading ${className}`} aria-label={children}>
      {children.split(" ").map((word, i) => (
        <span className="word-mask" aria-hidden="true" key={i}>
          <span style={{ ["--word-delay" as string]: `${i * 45}ms` }}>{word}</span>{" "}
        </span>
      ))}
    </Tag>
  );
}

/* "Let's talk" button + contact dialog */
export function ContactButton({
  className = "",
  children = "Let’s talk",
  magnetic = false,
}: {
  className?: string;
  children?: ReactNode;
  magnetic?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const [open, setOpen] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(v) => {
        setOpen(v);
        setCopied(false);
        setCopyFailed(false);
      }}
    >
      {(() => {
        const trigger = (
          <Dialog.Trigger asChild>
            <button className={`motion-cta ${className}`}>
              <span>{children}</span>
              <Plus size={18} />
            </button>
          </Dialog.Trigger>
        );
        return magnetic ? <Magnetic>{trigger}</Magnetic> : trigger;
      })()}
      <Dialog.Portal>
        <Dialog.Overlay className="contact-shade" />
        <Dialog.Content className="contact-dialog">
          <Dialog.Close className="dialog-close" aria-label="Close contact details">
            <X />
          </Dialog.Close>
          <span className="eyebrow">LET’S CONNECT</span>
          <Dialog.Title className="contact-title">
            Good work starts
            <br />
            with a conversation.
          </Dialog.Title>
          <Dialog.Description className="contact-description">
            Have a product challenge or a UX/UI opportunity in mind? I’d love to hear about it.
          </Dialog.Description>
          <a className="contact-link" href={`mailto:${EMAIL}`}>
            <span>{EMAIL}</span>
            <Mail size={20} />
          </a>
          <div className="contact-secondary">
            <button
              className="copy-link"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(EMAIL);
                  setCopied(true);
                  setCopyFailed(false);
                } catch {
                  setCopied(false);
                  setCopyFailed(true);
                }
              }}
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              <span>{copied ? "Email copied" : "Copy email"}</span>
            </button>
            <a href={LINKEDIN} target="_blank" rel="noreferrer">
              Connect on LinkedIn
            </a>
          </div>
          <p className="contact-note" role="status">
            {copied
              ? "Ready to paste into your email app."
              : copyFailed
                ? "Select and copy the email address above."
                : "Devender Singh · UX/UI & Product Design"}
          </p>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/* Sticky header: shrinks on scroll, highlights the active section, full-screen menu */
export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
      let current = "";
      for (const id of ["work", "about", "approach"]) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 180) current = id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="header-inner">
        <Link className="identity" href="/" aria-label="Devender Singh, home">
          <span className="ds-mark">
            ds<span>.</span>
          </span>
          <span className="identity-name">
            Devender Singh<small>UX/UI Designer</small>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {[
            ["work", "Work"],
            ["about", "About"],
            ["approach", "Approach"],
          ].map(([id, label]) => (
            <Link key={id} className={active === id ? "active" : ""} href={`/#${id}`}>
              <span>
                <i>{label}</i>
                <i aria-hidden="true">{label}</i>
              </span>
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <ThemeToggle />
          <ContactButton magnetic />
          <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
            <Dialog.Trigger asChild>
              <button
                className={`menu-trigger ${menuOpen ? "is-open" : ""}`}
                aria-label="Open navigation"
                aria-expanded={menuOpen}
              >
                <span>Menu</span>
                <div>
                  <i />
                  <i />
                </div>
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="menu-shade" />
              <Dialog.Content className="menu-overlay">
                <div className="menu-top">
                  <span className="ds-mark">
                    ds<span>.</span>
                  </span>
                  <Dialog.Close className="menu-close">
                    Close <X size={23} />
                  </Dialog.Close>
                </div>
                <Dialog.Title className="sr-only">Portfolio navigation</Dialog.Title>
                <Dialog.Description className="sr-only">
                  Explore my work, approach and contact details.
                </Dialog.Description>
                <div className="menu-content">
                  <span className="eyebrow">TAKE A LOOK AROUND</span>
                  <nav aria-label="Expanded navigation">
                    {[
                      ["Selected work", "/#work"],
                      ["About me", "/#about"],
                      ["My approach", "/#approach"],
                      ["Let’s talk", "/#contact"],
                    ].map(([label, href], i) => (
                      <Link
                        key={label}
                        style={{ ["--delay" as string]: `${i * 65}ms` }}
                        onClick={() => setMenuOpen(false)}
                        href={href}
                      >
                        <span>{label}</span>
                        <Plus />
                      </Link>
                    ))}
                  </nav>
                  <div className="menu-foot">
                    <span>UX/UI · Product Design · Design Systems</span>
                    <span>Based in India.</span>
                  </div>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
      <span className="page-progress" aria-hidden="true" />
    </header>
  );
}

/* Scroll reveals, page progress bar, scroll-story word highlight, hero tint, cursor follower */
export function MotionLayer() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer:fine)");
    let io: IntersectionObserver | undefined;
    let mo: MutationObserver | undefined;
    let scrollFrame = 0;
    let cursorFrame = 0;
    let x = 0,
      y = 0,
      targetX = 0,
      targetY = 0;
    let animating = false;

    const setupReveals = () => {
      document.documentElement.classList.toggle("motion-ready", !reduced.matches);
      if (reduced.matches) {
        document.querySelectorAll(".reveal,.word-heading").forEach((el) => el.classList.add("revealed"));
        return;
      }
      io = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("revealed");
              io?.unobserve(entry.target);
            }
          }),
        { threshold: 0.12, rootMargin: "0px 0px -20px 0px" },
      );
      const observeAll = () =>
        document
          .querySelectorAll(".reveal:not(.revealed),.word-heading:not(.revealed)")
          .forEach((el) => io?.observe(el));
      observeAll();
      mo = new MutationObserver(observeAll);
      const main = document.getElementById("main");
      if (main) mo.observe(main, { childList: true, subtree: true });
    };
    setupReveals();

    const onScrollFrame = () => {
      scrollFrame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty(
        "--page-progress",
        `${max > 0 ? (window.scrollY / max) * 100 : 0}%`,
      );
      const story = document.querySelector<HTMLElement>(".scroll-story");
      if (story) {
        const rect = story.getBoundingClientRect();
        const progress = Math.max(
          0,
          Math.min(1, (window.innerHeight * 0.72 - rect.top) / (rect.height * 0.65)),
        );
        const words = story.querySelectorAll(".scroll-word");
        words.forEach((w, i) => w.classList.toggle("is-read", reduced.matches || progress >= i / words.length));
        story.style.setProperty("--reading-progress", `${reduced.matches ? 100 : progress * 100}%`);
      }
      const hero = document.querySelector<HTMLElement>(".hero");
      if (hero) {
        hero.style.setProperty(
          "--hero-scroll",
          String(reduced.matches ? 0 : Math.max(0, Math.min(1, window.scrollY / (window.innerHeight * 0.7)))),
        );
      }
    };
    const onScroll = () => {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(onScrollFrame);
    };

    const onMotionPrefChange = () => {
      io?.disconnect();
      mo?.disconnect();
      setupReveals();
      if (reduced.matches) {
        cursorRef.current?.classList.remove("visible");
        cancelAnimationFrame(cursorFrame);
        animating = false;
      }
      onScrollFrame();
    };

    const followCursor = () => {
      x += (targetX - x) * 0.2;
      y += (targetY - y) * 0.2;
      if (cursorRef.current) cursorRef.current.style.transform = `translate3d(${x}px,${y}px,0)`;
      if (Math.abs(targetX - x) + Math.abs(targetY - y) > 0.3) cursorFrame = requestAnimationFrame(followCursor);
      else animating = false;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!finePointer.matches || reduced.matches || e.pointerType === "touch") return;
      targetX = e.clientX;
      targetY = e.clientY;
      const cursor = cursorRef.current;
      if (cursor) {
        cursor.classList.add("visible");
        const target = (e.target as Element | null)?.closest<HTMLElement>("[data-cursor]");
        cursor.classList.toggle("expanded", !!target);
        if (cursor.firstElementChild) cursor.firstElementChild.textContent = target?.dataset.cursor || "";
      }
      if (!animating) {
        animating = true;
        followCursor();
      }
    };
    const onPointerLeave = () => cursorRef.current?.classList.remove("visible");

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    reduced.addEventListener("change", onMotionPrefChange);
    onScrollFrame();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      reduced.removeEventListener("change", onMotionPrefChange);
      io?.disconnect();
      mo?.disconnect();
      cancelAnimationFrame(scrollFrame);
      cancelAnimationFrame(cursorFrame);
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);

  return (
    <div ref={cursorRef} aria-hidden="true" className="cursor-follower">
      <span />
    </div>
  );
}

export function Footer() {
  return (
    <footer id="contact">
      <FooterTrail targetId="contact" />
      <div className="footer-top">
        <div>
          <span className="eyebrow reveal">HAVE A PRODUCT CHALLENGE IN MIND?</span>
          <RevealHeading>Let’s make it feel simple.</RevealHeading>
          <p className="reveal">Thoughtful UX. Clear interfaces. A better way forward.</p>
        </div>
        <ContactButton magnetic>Start a conversation</ContactButton>
      </div>
      <div className="footer-bottom">
        <Link className="footer-name" href="/">
          Devender Singh<span>UX/UI &amp; Product Design</span>
        </Link>
        <a href={LINKEDIN} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a href="#top" className="back-top">
          Back to top <Plus size={15} />
        </a>
        <span>© {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
