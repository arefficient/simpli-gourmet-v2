"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus, Minus, ArrowRight } from "lucide-react";

export default function Home() {
  const [openAccordion, setOpenAccordion] = useState<number | null>(0);

  const services = [
    {
      title: "Repass",
      tagline: "Honoring memories with compassionate culinary grace.",
      description: "Thoughtfully curated menus providing comfort and elegance during gatherings of remembrance. Delivered with utmost discretion, care, and seamless service.",
    },
    {
      title: "Hibachi Experience",
      tagline: "Interactive, high-flair hibachi-style dining in your home or venue.",
      description: "An unforgettable culinary show featuring chef grilling prime proteins, fried rice, and fresh vegetables live before your guests.",
    },
    {
      title: "Corporate Catering",
      tagline: "Executive breakfasts, boardroom lunches, and gala dinners.",
      description: "Elevate corporate meetings and client receptions with tailored catering designed to impress discerning palettes and reflect elite brand standards.",
    },
    {
      title: "Full-Service Events",
      tagline: "End-to-end culinary production for weddings and private galas.",
      description: "Comprehensive event catering including customized multi-course plating, professional waitstaff, bar service, and immaculate tablescape coordination.",
    },
    {
      title: "Private Chef Experience",
      tagline: "Intimate multi-course fine dining prepared exclusively for you.",
      description: "Chef Simpli brings the fine dining restaurant experience directly into your private residence, complete with wine pairing recommendations and full cleanup.",
    },
  ];

  const toggleAccordion = (index: number) => {
    setOpenAccordion(openAccordion === index ? null : index);
  };

  return (
    <div className="bg-cream text-burgundy">
      {/* Hero Section with Full-Bleed Food Photography */}
      <section className="relative min-h-[85vh] lg:min-h-[90vh] flex items-center justify-center overflow-hidden bg-burgundy-dark">
        <div className="absolute inset-0 z-0 opacity-60">
          <Image
            src="/images/574925758_122224464080093361_4845442537612166263_n.jpg"
            alt="Seared salmon salad with avocado, microgreens, and soft-boiled egg by Simpli Gourmet"
            fill
            priority
            className="object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-burgundy-dark/90 via-burgundy-dark/40 to-transparent z-10" />

        <div className="relative z-20 max-w-5xl mx-auto px-6 text-center text-cream py-24">
          <span className="inline-block text-xs uppercase tracking-[0.3em] text-gold-light mb-4 font-sans font-semibold">
            Detroit’s Luxury Catering Concierge
          </span>
          <h1 className="font-serif italic text-4xl sm:text-6xl lg:text-7xl font-bold tracking-wide mb-6 leading-[1.1]">
            Exceeding Your Expectations
          </h1>
          <p className="font-sans font-light text-lg sm:text-xl text-cream/95 max-w-2xl mx-auto mb-10 leading-relaxed">
            Crafted with care and bold flavor, our menus turn any gathering into an unforgettable celebration.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="rounded-full bg-burgundy text-cream px-10 py-4 text-xs uppercase tracking-widest font-medium transition-all duration-300 hover:bg-burgundy-dark shadow-lg border border-gold/30"
            >
              Request a Quote
            </Link>
            <Link
              href="/menu"
              className="rounded-full bg-transparent text-cream border border-cream/50 px-10 py-4 text-xs uppercase tracking-widest font-medium transition-all duration-300 hover:bg-cream/10"
            >
              Explore Menus
            </Link>
          </div>
        </div>
      </section>

      {/* Ticker / Editorial Marquee Banner */}
      <div className="bg-burgundy text-cream py-5 overflow-hidden border-y border-gold/30">
        <div className="flex whitespace-nowrap animate-marquee items-center space-x-12 uppercase tracking-[0.25em] text-xs font-sans font-medium text-gold-light">
          <span>Exceeding Your Expectations</span>
          <span className="text-gold">✦</span>
          <span>Simpli Gourmet</span>
          <span className="text-gold">✦</span>
          <span>Detroit Luxury Catering</span>
          <span className="text-gold">✦</span>
          <span>Private Chef Experiences</span>
          <span className="text-gold">✦</span>
          <span>Hibachi & Corporate Events</span>
          <span className="text-gold">✦</span>
        </div>
      </div>

      {/* Featured Food & Intro Section (Matches Reference Layout) */}
      <section className="py-24 lg:py-32 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-xl border border-gold/20">
            <Image
              src="https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=1200&auto=format&fit=crop"
              alt="Fresh gourmet grilled salmon salad bowl with avocado and organic greens prepared by Simpli Gourmet"
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="space-y-8">
            <span className="text-xs uppercase tracking-[0.3em] text-gold font-sans font-semibold">
              Refined Culinary Artistry
            </span>
            <h2 className="font-serif italic text-4xl lg:text-5xl font-bold leading-tight">
              Crafted with care and bold flavor
            </h2>
            <p className="font-sans font-light text-burgundy/80 text-base leading-relaxed">
              At Simpli Gourmet, every detail is meticulously orchestrated. From private intimate dinners in Detroit’s finest residences to grand corporate galas, we deliver an elite standard of culinary excellence that leaves a lasting impression on your guests.
            </p>
            <div className="pt-4">
              <Link
                href="/about"
                className="inline-flex items-center text-xs uppercase tracking-[0.2em] font-medium text-burgundy hover:text-gold transition-colors group"
              >
                Discover Chef Simpli’s Story
                <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Catering Your Way Accordion Section (Exact match to reference image 3) */}
      <section className="py-24 lg:py-32 bg-cream-light border-y border-gold/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            {/* Accordion List (7 cols) */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <h2 className="font-serif italic text-4xl lg:text-5xl font-bold mb-3">
                  Catering, Your Way
                </h2>
                <p className="font-sans font-light text-sm text-burgundy/70">
                  From intimate dinners to full events, every menu is built around you.
                </p>
              </div>

              <div className="space-y-0">
                {services.map((service, index) => {
                  const isOpen = openAccordion === index;
                  return (
                    <div
                      key={service.title}
                      className="border-b border-gold/40 py-6 transition-all duration-300"
                    >
                      <button
                        onClick={() => toggleAccordion(index)}
                        className="w-full flex items-center justify-between text-left group focus:outline-none"
                      >
                        <span className="font-serif italic text-2xl lg:text-3xl font-normal group-hover:text-gold transition-colors">
                          {service.title}
                        </span>
                        <div className="w-8 h-8 rounded-full border border-gold/50 flex items-center justify-center text-burgundy group-hover:bg-burgundy group-hover:text-cream transition-all duration-200">
                          {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                        </div>
                      </button>

                      {isOpen && (
                        <div className="pt-4 pb-2 pr-12 animate-in fade-in duration-300">
                          <p className="font-sans font-medium text-xs tracking-wider text-gold mb-2 uppercase">
                            {service.tagline}
                          </p>
                          <p className="font-sans font-light text-sm text-burgundy/80 leading-relaxed">
                            {service.description}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="pt-6">
                <Link
                  href="/menu"
                  className="rounded-full bg-burgundy text-cream px-9 py-3.5 text-xs uppercase tracking-widest font-medium inline-block transition-all duration-300 hover:bg-burgundy-dark shadow-sm"
                >
                  Explore Services
                </Link>
              </div>
            </div>

            {/* Tall Portrait Photo of Chef Simpli (5 cols) - Matches reference image 3 */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border border-gold/30">
                <Image
                  src="/images/Chef_Simpli.png"
                  alt="Chef Simpli"
                  fill
                  className="object-cover object-top"
                />
              </div>
              {/* Floating aesthetic badge */}
              <div className="absolute -bottom-6 -left-6 bg-burgundy text-cream p-6 rounded-xl shadow-xl border border-gold/30 hidden sm:block max-w-[220px]">
                <p className="font-serif italic text-lg font-bold mb-1">“Perfection in every plate.”</p>
                <p className="font-sans text-[11px] text-gold uppercase tracking-wider">Chef Simpli</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hibachi & Experience Showcase (Matches reference image 5) */}
      <section className="py-24 lg:py-32 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-gold/30 bg-burgundy-dark min-h-[500px] flex items-center">
          <div className="absolute inset-0 z-0 opacity-50">
            <Image
              src="/images/contact-hero.jpg"
              alt="Live hibachi-style catering setup by Simpli Gourmet"
              fill
              className="object-cover object-center"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-burgundy-dark/95 via-burgundy-dark/70 to-transparent z-10" />

          <div className="relative z-20 max-w-2xl px-8 lg:px-16 py-16 text-cream space-y-6">
            <span className="text-xs uppercase tracking-[0.3em] text-gold font-sans font-semibold">
              Signature Interactive Dining
            </span>
            <h2 className="font-serif italic text-4xl lg:text-6xl font-bold leading-tight">
              An Unforgettable Experience!
            </h2>
            <p className="font-sans font-light text-base text-cream/90 leading-relaxed">
              Bring the excitement and sizzle of elite hibachi right to your backyard or venue. Premium proteins, garlic butter fried rice, and master culinary showmanship tailored for your private event.
            </p>
            <div className="pt-4">
              <Link
                href="/menu"
                className="rounded-full bg-cream text-burgundy px-9 py-3.5 text-xs uppercase tracking-widest font-semibold inline-block transition-all duration-300 hover:bg-gold-light shadow-md"
              >
                View Hibachi Package
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
