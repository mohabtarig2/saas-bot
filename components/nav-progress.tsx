"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export function NavProgress() {
  const pathname = usePathname();
  const [width, setWidth] = useState(0);
  const [opacity, setOpacity] = useState(0);
  const prevPath = useRef(pathname);
  const raf = useRef<number | null>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function start() {
    if (raf.current) cancelAnimationFrame(raf.current);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    setOpacity(1);
    setWidth(0);
    let w = 0;
    function step() {
      w += (90 - w) * 0.06;
      setWidth(w);
      if (w < 89) raf.current = requestAnimationFrame(step);
    }
    raf.current = requestAnimationFrame(step);
  }

  function finish() {
    if (raf.current) cancelAnimationFrame(raf.current);
    setWidth(100);
    hideTimer.current = setTimeout(() => {
      setOpacity(0);
      hideTimer.current = setTimeout(() => setWidth(0), 300);
    }, 180);
  }

  useEffect(() => {
    function onClick(e: MouseEvent) {
      const a = (e.target as Element).closest("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
      if (a.target === "_blank") return;
      if (href.startsWith("http") && !href.startsWith(location.origin)) return;
      start();
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (pathname !== prevPath.current) {
      prevPath.current = pathname;
      finish();
    }
  }, [pathname]);

  return (
    <div
      aria-hidden
      style={{
        position: "fixed",
        top: 0,
        insetInlineStart: 0,
        insetInlineEnd: 0,
        height: 3,
        zIndex: 9999,
        pointerEvents: "none",
        opacity,
        transition: "opacity 0.28s ease",
      }}
    >
      <div
        style={{
          height: "100%",
          width: `${width}%`,
          background: "linear-gradient(90deg, var(--primary), #5b9bff)",
          transition: width === 100 ? "width 0.22s ease" : "none",
          boxShadow: "0 0 14px rgba(20,86,204,0.5)",
          borderRadius: "0 999px 999px 0",
        }}
      />
    </div>
  );
}
