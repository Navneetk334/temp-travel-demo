"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { isToursEnabled } from "@/lib/feature-flags";
import { usePathname } from "next/navigation";
import { Car, MapPin, Phone, Mail, Award } from "lucide-react";
import { trackConversionEvent } from "@/lib/analytics";

export default function Footer() {
  const pathname = usePathname();
  if (pathname === "/gallery") return null;

  return (
    <footer className="bg-background border-t border-border text-foreground pt-16 pb-8 text-xs">
      <div className="max-w-[1750px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        {/* Brand Column */}
        <div className="space-y-4">
          <Link href="/" className="inline-block" title="Temp Travel Home">
            <Image
              src="/images/logo.png"
              alt="TEMP TRAVEL CAR RENTALS PVT LTD"
              width={140}
              height={48}
              className="h-10 sm:h-12 w-auto object-contain"
            />
          </Link>
          <p className="text-foreground leading-relaxed">
            TEMP TRAVEL CAR RENTALS PVT LTD is India's leading corporate transit and leisure travel management partner, specializing in compliant, safe, and efficient mobility.
          </p>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-background/5 border border-white/10 rounded-full text-[10px] font-semibold text-accent uppercase tracking-wider backdrop-blur-sm">
            <Award className="w-4 h-4 text-accent shrink-0" />
            <span>Verified Commercial Fleet</span>
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="space-y-4">
          <h4 className="text-foreground font-bold uppercase tracking-wider text-[10px]">Quick Links</h4>
          <ul className="space-y-2.5">
            <li>
              <Link href="/" className="hover:text-accent transition-colors">Home</Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-accent transition-colors">About Us</Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-accent transition-colors">Our Services</Link>
            </li>
            <li>
              <Link href="/fleet" className="hover:text-accent transition-colors">Fleet Showcase</Link>
            </li>
            <li>
              <Link href="/locations" className="hover:text-accent transition-colors">Service Locations</Link>
            </li>
            {isToursEnabled && (
              <li>
                <Link href="/tours" className="hover:text-accent transition-colors">Tour Packages</Link>
              </li>
            )}
            <li>
              <Link href="/corporate-inquiry" className="hover:text-accent transition-colors">Corporate Inquiry</Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-accent transition-colors">Blog & Guides</Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-accent transition-colors">Contact Us</Link>
            </li>
          </ul>
        </div>

        {/* Services Column */}
        <div className="space-y-4">
          <h4 className="text-foreground font-bold uppercase tracking-wider text-[10px]">Our Offerings</h4>
          <ul className="space-y-2.5">
            <li>
              <Link href="/services" className="hover:text-accent transition-colors">Corporate Transportation</Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-accent transition-colors">Pickup & Drop</Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-accent transition-colors">Airport Transfer</Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-accent transition-colors">Local Car Rentals</Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-accent transition-colors">Outstation Car Rentals</Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-accent transition-colors">Domestic Tour Packages</Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-accent transition-colors">International Tour Packages</Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-accent transition-colors">Customized Travel Solution</Link>
            </li>
          </ul>
        </div>

        {/* Contact Info Column */}
        <div className="space-y-4">
          <h4 className="text-foreground font-bold uppercase tracking-wider text-[10px]">Corporate Office</h4>
          <ul className="space-y-3">
            <li className="flex gap-2 items-start">
              <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
              <span className="leading-relaxed text-muted-foreground">
                Plot No. 183, Kh No. 16/2, A-Block, Qutub Vihar PH-I, New Delhi - 110071
              </span>
            </li>
            <li className="flex gap-2 items-center">
              <Phone className="w-4 h-4 text-accent shrink-0" />
              <a
                href="tel:+917011729639"
                onClick={() => trackConversionEvent("phone_click", { cta_location: "footer" })}
                className="text-muted-foreground hover:underline font-bold"
              >
                +91 70117 29639
              </a>
            </li>
            <li className="flex gap-2 items-center">
              <Mail className="w-4 h-4 text-accent shrink-0" />
              <a
                href="mailto:sales@temptravel.co.in"
                onClick={() => trackConversionEvent("email_click", { cta_location: "footer" })}
                className="text-muted-foreground hover:underline"
              >
                sales@temptravel.co.in
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-[1750px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 mt-8 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between text-foreground gap-4">
        <div>
          &copy; 2026 TEMP TRAVEL CAR RENTALS PVT LTD. All rights reserved.
        </div>
        <div className="flex gap-6">
          <Link href="/terms-and-conditions" className="hover:text-accent">Terms & Conditions</Link>
          <Link href="/privacy-policy" className="hover:text-accent">Privacy Policy</Link>
          <Link href="/refund-policy" className="hover:text-accent">Refund Policy</Link>
        </div>
      </div>
    </footer>
  );
}

