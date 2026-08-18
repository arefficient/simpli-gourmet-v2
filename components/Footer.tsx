import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-burgundy text-cream pt-20 pb-12 border-t border-burgundy-dark">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="md:col-span-2 space-y-6">
          <span className="font-serif italic text-4xl font-bold tracking-tight block text-cream">
            Simpli Gourmet
          </span>
          <p className="text-cream/80 font-light max-w-md leading-relaxed text-base">
            Detroit&apos;s premier luxury catering and private chef service. Crafted with care and bold flavor — turning any gathering into an unforgettable celebration.
          </p>
          <div className="text-sm text-cream/70 font-light">
            <p>Detroit, Michigan & Surrounding Areas</p>
            <p className="mt-1">Inquiries: info@simpligourmet.com</p>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="font-serif italic text-xl text-gold">Navigation</h4>
          <ul className="space-y-2.5 text-sm font-light text-cream/80">
            <li>
              <Link href="/" className="hover:text-gold transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-gold transition-colors">
                About Chef Simpli
              </Link>
            </li>
            <li>
              <Link href="/menu" className="hover:text-gold transition-colors">
                Menu & Packages
              </Link>
            </li>
            <li>
              <Link href="/gallery" className="hover:text-gold transition-colors">
                Gallery
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-gold transition-colors">
                Contact & Quotes
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="font-serif italic text-xl text-gold">Excellence</h4>
          <p className="text-sm font-light text-cream/80 leading-relaxed">
            Every menu is built around you. From intimate dinners to large-scale corporate galas, we deliver bespoke culinary perfection.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-block rounded-full bg-gold text-burgundy font-medium text-xs px-6 py-3 tracking-wider uppercase transition-all duration-300 hover:bg-gold-light"
            >
              Book Your Event
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-8 border-t border-cream/10 flex flex-col sm:flex-row items-center justify-between text-xs text-cream/60 font-light">
        <p>&copy; {new Date().getFullYear()} Simpli Gourmet LLC. All rights reserved.</p>
        <p className="mt-2 sm:mt-0">Luxury Catering & Culinary Artistry in Detroit, MI</p>
      </div>
    </footer>
  );
}
