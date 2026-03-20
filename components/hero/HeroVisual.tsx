"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function HeroVisual() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const blobRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!wrapRef.current || !blobRef.current) return;

    const wrap = wrapRef.current;
    const blob = blobRef.current;

    const quickX = gsap.quickTo(blob, "x", { duration: 0.6, ease: "power3" });
    const quickY = gsap.quickTo(blob, "y", { duration: 0.6, ease: "power3" });

    const onMove = (e: MouseEvent) => {
      const rect = wrap.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      quickX(dx * 0.05);
      quickY(dy * 0.05);
    };

    const floatTween = gsap.to(blob, {
      y: "-=16",
      duration: 3.2,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
    });

    wrap.addEventListener("mousemove", onMove);

    return () => {
      wrap.removeEventListener("mousemove", onMove);
      floatTween.kill();
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(99,102,241,0.35),transparent_42%),radial-gradient(circle_at_80%_35%,rgba(6,182,212,0.25),transparent_42%)]" />
      <div
        ref={blobRef}
        className="absolute left-1/2 top-1/2 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-[#6366F1]/35 via-[#06B6D4]/25 to-[#F59E0B]/30 blur-3xl"
      />
    </div>
  );
}

