"use client";
import { useEffect, useRef, type ReactNode, type CSSProperties } from "react";
import Link from "next/link";

export function Logo() {
  return (
    <span className="logo" aria-label="Biovelu">
      biovelu<i />
    </span>
  );
}

export function Reveal({ children, delay = 0, className = "", as: Tag = "div" }: { children: ReactNode; delay?: number; className?: string; as?: "div" | "section" | "p" | "h2" }) {
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  void Tag;
  const Any = "div";
  return (
    <Any ref={ref as React.RefObject<HTMLDivElement>} className={`rv ${className}`} style={{ "--d": `${delay}ms` } as CSSProperties}>
      {children}
    </Any>
  );
}

export const Arrow = ({ dir = "right" }: { dir?: "left" | "right" }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ transform: dir === "left" ? "scaleX(-1)" : undefined }}>
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const Chev = ({ down }: { down?: boolean }) => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ transform: down ? "rotate(90deg)" : undefined }}>
    <path d="M4 2l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function EarlyAccess({ size = "md", variant = "lime", children = "Join early access" }: { size?: "sm" | "md" | "lg"; variant?: "lime" | "dark"; children?: ReactNode }) {
  return (
    <Link href="/waitlist" className={`btn btn-${variant} ${size === "lg" ? "btn-lg" : size === "sm" ? "btn-sm" : ""}`}>
      {children}
    </Link>
  );
}
