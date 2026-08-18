"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Button from "@/components/Button";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Menu & Packages", href: "/menu" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur-md border-b border-burgundy/10 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-24 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex flex-col group">
          <span className="font-serif italic text-3xl lg:text-4xl font-bold tracking-tight text-burgundy group-hover:text-gold transition-colors">
            Simpli Gourmet
          </span>
          <span className="text-[10px] tracking-[0.25em] uppercase text-burgundy/70 font-medium -mt-1">
            Detroit, Michigan
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-sm tracking-wide transition-colors duration-200 font-medium pb-1 border-b-2 ${
                isActive(link.href)
                  ? "border-burgundy text-burgundy"
                  : "border-transparent text-burgundy/80 hover:text-burgundy hover:border-burgundy/40"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:block">
          <Button href="/contact">Request a Quote</Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-burgundy focus:outline-none"
          aria-label="Toggle mobile menu"
        >
          <div className="w-6 flex flex-col space-y-1.5">
            <span
              className={`h-0.5 w-full bg-burgundy transition-transform duration-300 ${
                mobileMenuOpen ? "rotate-45 translate-y-2" : ""
              }`}
            />
            <span
              className={`h-0.5 w-full bg-burgundy transition-opacity duration-300 ${
                mobileMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-0.5 w-full bg-burgundy transition-transform duration-300 ${
                mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </div>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-cream border-b border-burgundy/15 px-6 py-6 space-y-4 shadow-xl animate-fadeIn">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`block font-serif italic text-2xl py-2 ${
                isActive(link.href) ? "text-gold font-bold" : "text-burgundy"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4">
            <Button href="/contact" className="w-full">
              Request a Quote
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
