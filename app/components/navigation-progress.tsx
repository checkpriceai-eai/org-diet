"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type ProgressState = "idle" | "loading" | "complete";

export function NavigationProgress() {
  const router = useRouter();
  const pathname = usePathname();
  const [state, setState] = useState<ProgressState>("idle");
  const previousPathname = useRef(pathname);
  const completionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const safetyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navigationTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const start = () => {
      if (completionTimer.current) clearTimeout(completionTimer.current);
      if (safetyTimer.current) clearTimeout(safetyTimer.current);
      setState("loading");
      safetyTimer.current = setTimeout(() => setState("idle"), 8000);
    };

    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      if (!(event.target instanceof Element)) return;
      const anchor = event.target.closest("a");
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;

      const destination = new URL(anchor.href, window.location.href);
      if (destination.origin !== window.location.origin) return;

      const current = new URL(window.location.href);
      const samePage =
        destination.pathname === current.pathname &&
        destination.search === current.search;

      if (samePage) return;

      event.preventDefault();
      start();

      if (navigationTimer.current) clearTimeout(navigationTimer.current);
      const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? 50
        : 1000;
      const href = `${destination.pathname}${destination.search}${destination.hash}`;
      navigationTimer.current = setTimeout(() => router.push(href), delay);
    };

    document.addEventListener("click", handleClick, true);
    window.addEventListener("popstate", start);

    return () => {
      document.removeEventListener("click", handleClick, true);
      window.removeEventListener("popstate", start);
      if (completionTimer.current) clearTimeout(completionTimer.current);
      if (safetyTimer.current) clearTimeout(safetyTimer.current);
      if (navigationTimer.current) clearTimeout(navigationTimer.current);
    };
  }, [router]);

  useEffect(() => {
    if (previousPathname.current === pathname) return;
    previousPathname.current = pathname;

    if (safetyTimer.current) clearTimeout(safetyTimer.current);
    setState("complete");
    completionTimer.current = setTimeout(() => setState("idle"), 350);
  }, [pathname]);

  return (
    <div
      aria-hidden="true"
      className={`navigation-progress navigation-progress--${state}`}
    />
  );
}
