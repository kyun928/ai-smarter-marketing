import { useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";

export function HashScrollHandler() {
  const { hash, pathname } = useRouterState({ select: (s) => s.location });

  useEffect(() => {
    if (!hash) {
      if (typeof window !== "undefined" && pathname) window.scrollTo(0, 0);
      return;
    }
    const id = hash.replace(/^#/, "");
    // wait for content
    const attempt = (n: number) => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (n > 0) {
        setTimeout(() => attempt(n - 1), 100);
      }
    };
    setTimeout(() => attempt(10), 50);
  }, [hash, pathname]);

  return null;
}