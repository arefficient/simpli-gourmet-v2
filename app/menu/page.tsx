import Card from "@/components/Card";

export default function MenuPage() {
  const packages = [
    {
      title: "Repass Package",
      price: "$499",
      guestCount: "Up to 40 Guests",
      description: "Compassionate, dignified culinary care designed to support families during moments of remembrance. Includes comforting classic mains, sides, and beverage station.",
      features: [
        "Choice of 2 Signature Entrées",
        "3 Gourmet Accompaniments & Sides",
        "Artisan Garden Salad & Rolls",
        "Sweet Tea, Lemonade & Coffee Service",
        "Professional Setup & Attendants",
      ],
      ctaText: "Select Repass Package",
      ctaHref: "/contact?package=repass",
    },
    {
      title: "Hibachi Experience",
      price: "$599",
      guestCount: "Up to 35 Guests",
      description: "An interactive, high-flair hibachi-style culinary show right at your venue. Our professional hibachi chefs grill prime proteins and signature fried rice live.",
      features: [
        "Hibachi Chicken & NY Strip Steak",
        "Garlic Butter Fried Rice & Noodles",
        "Fresh hibachi-grilled Vegetables",
        "Signature Yum-Yum & Ginger Sauces",
        "Live Chef Showmanship & Grilling",
      ],
      ctaText: "Select Hibachi Experience",
      ctaHref: "/contact?package=hibachi",
    },
    {
      title: "Corporate Catering",
      price: "Custom Pricing",
      guestCount: "Tailored to Your Headcount",
      description: "Executive-tier breakfasts, multi-course boardroom lunches, and gala event catering designed to impress clients and elevate corporate functions.",
      features: [
        "Customized Menus & Dietary Options",
        "Plated or Buffet Service Styles",
        "Professional Waitstaff & Bartenders",
        "Complete Tableware & Linens Available",
        "Dedicated Event Coordinator",
      ],
      ctaText: "Request Corporate Quote",
      ctaHref: "/contact?package=corporate",
    },
  ];

  const addOns = [
    {
      name: "Private Chef In-Home Dining",
      price: "$150 / hr",
      desc: "Dedicated personal chef preparing multi-course fine dining in your kitchen.",
    },
    {
      name: "Artisan Charcuterie & Grazing Table",
      price: "$350",
      desc: "Luxurious display of imported cheeses, cured meats, fresh fruits, and nuts.",
    },
    {
      name: "Gourmet Dessert & Pastry Bar",
      price: "$275",
      desc: "Assortment of artisan mini cakes, tarts, chocolate strawberries, and pastries.",
    },
  ];

  return (
    <div className="bg-cream text-burgundy py-16 lg:py-24">
      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center mb-20">
        <span className="text-xs uppercase tracking-[0.3em] text-gold font-sans font-semibold mb-3 block">
          Curated Offerings
        </span>
        <h1 className="font-serif italic text-4xl sm:text-6xl font-bold mb-6">
          Menu & Packages
        </h1>
        <p className="font-sans font-light text-base lg:text-lg text-burgundy/80 max-w-2xl mx-auto leading-relaxed">
          Meticulously crafted catering packages designed for flawless execution and unforgettable flavor.
        </p>
      </div>

      {/* Packages Grid using identical Card component */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 mb-28">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 items-stretch">
          {packages.map((pkg, idx) => (
            <Card
              key={idx}
              title={pkg.title}
              price={pkg.price}
              guestCount={pkg.guestCount}
              description={pkg.description}
              features={pkg.features}
              ctaText={pkg.ctaText}
              ctaHref={pkg.ctaHref}
            />
          ))}
        </div>
      </section>

      {/* Additional Enhancements Section */}
      <section className="bg-cream-light py-24 border-y border-gold/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-gold font-sans font-semibold mb-3 block">
              Signature Upgrades
            </span>
            <h2 className="font-serif italic text-3xl lg:text-4xl font-bold">
              Culinary Enhancements & Add-Ons
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {addOns.map((addon, index) => (
              <div
                key={index}
                className="bg-cream border border-gold/30 rounded-2xl p-8 flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-serif italic text-2xl font-bold">{addon.name}</h3>
                    <span className="font-serif text-xl font-bold text-gold">{addon.price}</span>
                  </div>
                  <div className="w-10 h-[1px] bg-gold/50 mb-4"></div>
                  <p className="font-sans font-light text-xs text-burgundy/80 leading-relaxed">
                    {addon.desc}
                  </p>
                </div>
                <div className="pt-6 mt-6 border-t border-gold/20">
                  <a
                    href="/contact"
                    className="block text-center rounded-full bg-burgundy text-cream py-3 text-xs uppercase tracking-widest font-medium hover:bg-burgundy-dark transition-all"
                  >
                    Add to Quote
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
