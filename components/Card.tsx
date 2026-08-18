import React from "react";
import Link from "next/link";

interface CardProps {
  title: string;
  price?: string;
  guestCount?: string;
  description: string;
  features?: string[];
  ctaText?: string;
  ctaHref?: string;
  onCtaClick?: () => void;
}

export default function Card({
  title,
  price,
  guestCount,
  description,
  features,
  ctaText = "Request Quote",
  ctaHref = "/contact",
  onCtaClick,
}: CardProps) {
  return (
    <div className="bg-cream-light border border-gold/30 rounded-2xl p-8 lg:p-10 flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-300 relative group">
      <div>
        {/* Header */}
        <div className="flex justify-between items-start mb-6">
          <h3 className="font-serif italic text-2xl lg:text-3xl text-burgundy font-semibold">
            {title}
          </h3>
          {price && (
            <div className="text-right">
              <span className="font-serif text-2xl font-bold text-burgundy">{price}</span>
              {guestCount && (
                <p className="text-xs uppercase tracking-widest text-gold font-sans font-medium">
                  {guestCount}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Divider */}
        <div className="w-12 h-[1px] bg-gold/50 mb-6"></div>

        {/* Description */}
        <p className="font-sans font-light text-burgundy/80 text-sm leading-relaxed mb-6">
          {description}
        </p>

        {/* Features List */}
        {features && features.length > 0 && (
          <ul className="space-y-3 mb-8">
            {features.map((feature, idx) => (
              <li key={idx} className="flex items-center text-xs font-sans tracking-wide text-burgundy/90">
                <span className="w-1.5 h-1.5 rounded-full bg-gold mr-3"></span>
                {feature}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Button Aligned to Bottom */}
      <div className="pt-6 border-t border-gold/20 mt-auto">
        {onCtaClick ? (
          <button
            onClick={onCtaClick}
            className="w-full rounded-full bg-burgundy text-cream py-3.5 text-xs font-medium uppercase tracking-widest transition-all duration-300 hover:bg-burgundy-dark text-center shadow-sm"
          >
            {ctaText}
          </button>
        ) : (
          <Link
            href={ctaHref}
            className="block w-full rounded-full bg-burgundy text-cream py-3.5 text-xs font-medium uppercase tracking-widest transition-all duration-300 hover:bg-burgundy-dark text-center shadow-sm"
          >
            {ctaText}
          </Link>
        )}
      </div>
    </div>
  );
}
