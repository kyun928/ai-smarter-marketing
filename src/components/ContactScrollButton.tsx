import { useRouter, useRouterState } from "@tanstack/react-router";
import { forwardRef, type ReactNode } from "react";
import { siteConfig, trackEvent } from "@/data/siteConfig";

type Props = {
  children?: ReactNode;
  className?: string;
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  event?: string;
  ariaLabel?: string;
  fullWidth?: boolean;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-50";

const variants = {
  primary:
    "bg-brand text-brand-foreground shadow-lg shadow-brand/25 hover:bg-brand/90 hover:shadow-xl hover:-translate-y-0.5",
  outline:
    "border-2 border-navy/15 bg-white text-navy hover:border-brand hover:text-brand",
  ghost: "bg-transparent text-navy hover:bg-navy/5",
};

const sizes = {
  sm: "h-10 px-5 text-sm",
  md: "h-12 px-6 text-base",
  lg: "h-14 px-8 text-base min-w-[11rem]",
};

export const ContactScrollButton = forwardRef<HTMLButtonElement, Props>(
  function ContactScrollButton(
    {
      children = "문의하기",
      className = "",
      variant = "primary",
      size = "md",
      event = "contact_click",
      ariaLabel,
      fullWidth,
    },
    ref,
  ) {
    const router = useRouter();
    const pathname = useRouterState({ select: (s) => s.location.pathname });

    const handleClick = () => {
      trackEvent(event);
      const scrollToContact = () => {
        const el = document.getElementById(siteConfig.contactSectionId);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      };
      if (pathname === "/") {
        scrollToContact();
      } else {
        router.navigate({ to: "/", hash: siteConfig.contactSectionId });
        // fallback scroll after navigation
        setTimeout(scrollToContact, 250);
      }
    };

    return (
      <button
        ref={ref}
        type="button"
        onClick={handleClick}
        aria-label={ariaLabel ?? "문의하기 섹션으로 이동"}
        className={`${base} ${variants[variant]} ${sizes[size]} ${
          fullWidth ? "w-full" : ""
        } ${className}`}
      >
        {children}
      </button>
    );
  },
);