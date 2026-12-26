"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { isToursEnabled } from "@/lib/feature-flags";

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Ensure site is locked to main theme
    document.documentElement.classList.remove("light");
    document.documentElement.classList.add("dark");
    localStorage.removeItem("theme");
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const leftLinks = [
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Fleet", href: "/fleet" },
  ];

  const rightLinks = [
    { name: "Blog", href: "/blog" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="fixed top-4 inset-x-0 z-30 px-4 flex justify-center pointer-events-none">
      <div className="pointer-events-auto bg-surface/80 backdrop-blur-xl border border-white/15 rounded-full px-7 py-3 sm:py-3.5 shadow-2xl shadow-slate-950/90 flex items-center gap-6 sm:gap-8 max-w-fit mx-auto transition-all duration-300 hover:border-amber-400/40">

        {/* Left Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 sm:gap-8 text-xs font-black uppercase tracking-wider text-foreground">
          {leftLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`transition-colors py-1 ${pathname === link.href || (link.href !== "/" && pathname?.startsWith(link.href))
                ? "text-accent font-extrabold"
                : "hover:text-accent font-bold"
                }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Centered Brand Logo (Functions as Home Link) */}
        <Link href="/" className="flex items-center px-2 group shrink-0" title="Temp Travel Home">
          <Image
            src="/images/logo.png"
            alt="TEMP TRAVEL CAR RENTALS PVT LTD"
            width={160}
            height={56}
            priority
            className="h-12 sm:h-14 md:h-16 w-auto object-contain group-hover:scale-105 transition-transform drop-shadow-md"
          />
        </Link>

        {/* Right Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 sm:gap-8 text-xs font-black uppercase tracking-wider text-foreground">
          {rightLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`transition-colors py-1 ${pathname === link.href || (link.href !== "/" && pathname?.startsWith(link.href))
                ? "text-accent font-extrabold"
                : "hover:text-accent font-bold"
                }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Mobile View Navigation Links & Drawer Toggle */}
        <div className="flex md:hidden items-center gap-3 text-[11px] font-extrabold text-foreground uppercase tracking-wider">
          {leftLinks.slice(0, 2).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`transition-colors ${pathname === link.href ? "text-accent" : "hover:text-accent"
                }`}
            >
              {link.name}
            </Link>
          ))}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="p-1.5 rounded-full bg-white/5 border border-white/10 text-foreground hover:text-accent transition-colors"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="pointer-events-auto md:hidden absolute top-full mt-2 inset-x-4 bg-surface/95 backdrop-blur-xl border border-white/15 rounded-2xl p-4 shadow-2xl grid grid-cols-2 gap-2 text-xs font-bold uppercase tracking-wider text-foreground"
        >
          {[
            ...leftLinks,
            { name: "Locations", href: "/locations" },
            ...(isToursEnabled ? [{ name: "Tours", href: "/tours" }] : []),
            ...rightLinks,
            { name: "Corporate", href: "/corporate-inquiry" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-3 py-2 rounded-xl transition-colors ${
                pathname === link.href || (link.href !== "/" && pathname?.startsWith(link.href))
                  ? "bg-amber-500/10 text-accent font-extrabold"
                  : "hover:bg-white/5 hover:text-accent"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

