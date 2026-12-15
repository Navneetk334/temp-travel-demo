"use client";

import React from "react";
import Link from "next/link";

interface TrackedCtaLinkProps {
  href: string;
  eventName: string;
  label: string;
  className?: string;
  external?: boolean;
  children: React.ReactNode;
}

export default function TrackedCtaLink({
  href,
  eventName,
  label,
  className = "",
  external = false,
  children,
}: TrackedCtaLinkProps) {
  const handleClick = () => {
    if (typeof window !== "undefined") {
      const w = window as any;
      if (typeof w.gtag === "function") {
        w.gtag("event", eventName, {
          event_category: "service_landing_cta",
          event_label: label,
        });
      }
      if (Array.isArray(w.dataLayer)) {
        w.dataLayer.push({
          event: eventName,
          cta_label: label,
          cta_href: href,
        });
      }
    }
  };

  if (external || href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("https://wa.me")) {
    return (
      <a
        href={href}
        onClick={handleClick}
        target={href.startsWith("https://") ? "_blank" : undefined}
        rel={href.startsWith("https://") ? "noopener noreferrer" : undefined}
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} onClick={handleClick} className={className}>
      {children}
    </Link>
  );
}
