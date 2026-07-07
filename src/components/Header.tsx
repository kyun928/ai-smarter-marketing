import { Link, useRouter, useRouterState } from "@tanstack/react-router";
import { Menu, Sparkles, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navigation, siteConfig, trackEvent } from "@/data/siteConfig";
import { ContactScrollButton } from "./ContactScrollButton";

function Brand() {
  return (
    <Link
      to="/"
      className="flex items-center gap-2 group"
      aria-label={`${siteConfig.serviceName} 홈으로 이동`}
    >
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand to-navy text-white shadow-md shadow-brand/25 transition-transform group-hover:scale-105">
        <Sparkles className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="text-lg font-bold tracking-tight">
        <span className="text-brand">AI</span>{" "}
        <span className="text-navy">Smarter</span>
      </span>
    </Link>
  );
}

function NavItem({
  href,
  label,
  active,
  onClick,
}: {
  href: string;
  label: string;
  active: boolean;
  onClick?: () => void;
}) {
  const router = useRouter();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const handleClick = (e: React.MouseEvent) => {
    trackEvent("navigation_click", { label });
    onClick?.();
    if (href.startsWith("/#") || href.includes("#")) {
      const [path, hash] = href.split("#");
      const targetPath = path || "/";
      if (pathname === targetPath) {
        e.preventDefault();
        const el = document.getElementById(hash);
        el?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        e.preventDefault();
        router.navigate({ to: targetPath, hash });
        setTimeout(() => {
          document
            .getElementById(hash)
            ?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 250);
      }
    }
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className={`relative px-3 py-2 text-sm font-medium transition-colors ${
        active ? "text-brand" : "text-navy/80 hover:text-navy"
      }`}
      aria-current={active ? "page" : undefined}
    >
      {label}
      {active && (
        <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-brand" />
      )}
    </a>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => {
    const [path] = href.split("#");
    if (!path) return false;
    if (path === "/" && pathname === "/") return href === "/";
    return path !== "/" && pathname === path;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Brand />

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="주요 메뉴"
        >
          {navigation.map((item) => (
            <NavItem
              key={item.href}
              href={item.href}
              label={item.label}
              active={isActive(item.href)}
            />
          ))}
        </nav>

        <div className="hidden md:block">
          <ContactScrollButton
            size="sm"
            event="header_contact_click"
            ariaLabel="문의하기 섹션으로 이동"
          />
        </div>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-lg text-navy hover:bg-navy/5 md:hidden"
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <nav
            className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4"
            aria-label="모바일 메뉴"
          >
            {navigation.map((item) => (
              <NavItem
                key={item.href}
                href={item.href}
                label={item.label}
                active={isActive(item.href)}
                onClick={() => setOpen(false)}
              />
            ))}
            <div className="pt-3">
              <ContactScrollButton
                fullWidth
                event="header_contact_click"
                ariaLabel="문의하기 섹션으로 이동"
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}