import Image from "next/image";
import Link from "next/link";
import { Award, Utensils, Heart, ShieldCheck } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="bg-cream text-burgundy py-16 lg:py-24">
      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center mb-20">
        <span className="text-xs uppercase tracking-[0.3em] text-gold font-sans font-semibold mb-3 block">
          The Culinary Visionary
        </span>
        <h1 className="font-serif italic text-4xl sm:text-6xl font-bold mb-6">
          Meet Chef Simpli
        </h1>
        <p className="font-sans font-light text-base lg:text-lg text-burgundy/80 max-w-2xl mx-auto leading-relaxed">
          The creative force and master mind behind Detroit’s most sought-after luxury catering experiences.
        </p>
      </div>

      {/* Main Bio Section with Prominent Photo (REQUIRED) */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 mb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-center">
          {/* Prominent Photo of Chef Simpli */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border-2 border-gold/40">
              <Image
                src="/images/Chef_Simpli.png"
                alt="Chef Simpli, founder of Simpli Gourmet"
                fill
                priority
                className="object-cover object-top"
              />
            </div>
            {/* Decorative Gold Border Accent */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 border border-gold/40 rounded-2xl -z-10 hidden sm:block"></div>
          </div>

          {/* Bio Content */}
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-block bg-gold/15 text-gold border border-gold/30 px-4 py-1.5 rounded-full text-xs font-sans tracking-widest uppercase font-semibold">
              Detroit Native & Culinary Artist
            </div>
            <h2 className="font-serif italic text-3xl lg:text-4xl font-bold leading-tight">
              “Cooking is not merely a profession; it is an intimate art form dedicated to creating joy.”
            </h2>
            <div className="space-y-4 font-sans font-light text-burgundy/80 text-sm lg:text-base leading-relaxed">
              <p>
                Born and raised in Detroit, Chef Simpli discovered her passion for food at her grandmother&apos;s side, where Sunday suppers were treated as sacred community rituals. That early foundation blossomed into rigorous professional culinary training and a relentless pursuit of perfection.
              </p>
              <p>
                With over a decade of high-end culinary experience, Chef Simpli established Simpli Gourmet to bridge the gap between high-end consulting-firm precision and the warmth of boutique hospitality. Whether executing a solemn repass, orchestrating a high-flair hibachi show, or catering an exclusive executive dinner, her philosophy remains unchanged: uncompromising quality, stunning visual presentation, and flawless execution.
              </p>
              <p>
                Her signature style blends classic techniques with modern gourmet flair, utilizing locally sourced Michigan ingredients and bold, memorable flavor profiles that continually exceed client expectations.
              </p>
            </div>
            <div className="pt-4 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="rounded-full bg-burgundy text-cream px-9 py-3.5 text-xs uppercase tracking-widest font-medium transition-all duration-300 hover:bg-burgundy-dark shadow-sm"
              >
                Book Chef Simpli
              </Link>
              <Link
                href="/menu"
                className="rounded-full bg-transparent text-burgundy border border-burgundy/40 px-9 py-3.5 text-xs uppercase tracking-widest font-medium transition-all duration-300 hover:bg-burgundy/5"
              >
                View Packages
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values / Pillars */}
      <section className="bg-cream-light py-24 border-y border-gold/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-gold font-sans font-semibold mb-3 block">
              The Simpli Standard
            </span>
            <h2 className="font-serif italic text-3xl lg:text-4xl font-bold">
              Our Core Pillars of Excellence
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-cream border border-gold/30 rounded-2xl p-8 text-center space-y-4 shadow-sm">
              <div className="w-12 h-12 mx-auto rounded-full bg-burgundy text-gold flex items-center justify-center">
                <Utensils size={22} />
              </div>
              <h3 className="font-serif italic text-xl font-bold">Culinary Mastery</h3>
              <p className="font-sans font-light text-xs text-burgundy/80 leading-relaxed">
                Flawlessly executed menus featuring prime ingredients, exquisite seasoning, and Michelin-tier presentation.
              </p>
            </div>

            <div className="bg-cream border border-gold/30 rounded-2xl p-8 text-center space-y-4 shadow-sm">
              <div className="w-12 h-12 mx-auto rounded-full bg-burgundy text-gold flex items-center justify-center">
                <Heart size={22} />
              </div>
              <h3 className="font-serif italic text-xl font-bold">Compassionate Care</h3>
              <p className="font-sans font-light text-xs text-burgundy/80 leading-relaxed">
                Deep empathy and personalized attention for every occasion, ensuring comfort, warmth, and peace of mind.
              </p>
            </div>

            <div className="bg-cream border border-gold/30 rounded-2xl p-8 text-center space-y-4 shadow-sm">
              <div className="w-12 h-12 mx-auto rounded-full bg-burgundy text-gold flex items-center justify-center">
                <Award size={22} />
              </div>
              <h3 className="font-serif italic text-xl font-bold">Personalized Elegance</h3>
              <p className="font-sans font-light text-xs text-burgundy/80 leading-relaxed">
                No two events are alike. Every gathering is custom-designed to match your exact aesthetic and vision.
              </p>
            </div>

            <div className="bg-cream border border-gold/30 rounded-2xl p-8 text-center space-y-4 shadow-sm">
              <div className="w-12 h-12 mx-auto rounded-full bg-burgundy text-gold flex items-center justify-center">
                <ShieldCheck size={22} />
              </div>
              <h3 className="font-serif italic text-xl font-bold">Flawless Execution</h3>
              <p className="font-sans font-light text-xs text-burgundy/80 leading-relaxed">
                Punctual, professional, and immaculate white-glove service from setup to final cleanup.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
