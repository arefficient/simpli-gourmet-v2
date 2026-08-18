import Image from "next/image";

export default function GalleryPage() {
  const galleryImages = [
    {
      src: "/images/476291850_122187277598093361_8414500877029737009_n.jpg",
      alt: "Strawberry berry cheesecake with fresh fruit and powdered sugar",
      title: "Signature Dessert Presentation",
    },
    {
      src: "/images/481782662_122191261718093361_356739266371665944_n.jpg",
      alt: "Elegant fresh fruit platter with pineapple, watermelon, and berries",
      title: "Fresh Fruit Display",
    },
    {
      src: "/images/484878775_122193357374093361_4581707787966528217_n.jpg",
      alt: "Gourmet charcuterie board with cheese, meats, fruit, and florals",
      title: "Artisan Charcuterie Board",
    },
    {
      src: "/images/485143126_122193275594093361_4153486148469330492_n.jpg",
      alt: "Pulled pork sandwich boxed lunch with chips and sides",
      title: "Boxed Lunch Catering",
    },
    {
      src: "/images/484753030_122193028370093361_5594610317888953463_n.jpg",
      alt: "Fresh salad bar buffet station with individual cups and toppings",
      title: "Executive Corporate Gala",
    },
    {
      src: "/images/484551648_122193028334093361_4662607787524056954_n.jpg",
      alt: "Tiered display of croissant sandwiches garnished with peppers",
      title: "Executive Brunch Spread",
    },
    {
      src: "/images/500261182_122202736466093361_8166871310302297234_n.jpg",
      alt: "Glazed chicken wings garnished with herbs and lemon",
      title: "Signature Wing Platter",
    },
    {
      src: "/images/608513066_122230986398093361_783133224713409266_n.jpg",
      alt: "Graduation-themed sliders with pickles and graduation cap picks",
      title: "Celebration Slider Bar",
    },
    {
      src: "/images/477439139_122188185962093361_470713421571213107_n.jpg",
      alt: "Baked macaroni and cheese with golden bubbling cheese topping",
      title: "Signature Southern Sides",
    },
  ];

  return (
    <div className="bg-cream text-burgundy py-16 lg:py-24">
      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center mb-20">
        <span className="text-xs uppercase tracking-[0.3em] text-gold font-sans font-semibold mb-3 block">
          Visual Portfolio
        </span>
        <h1 className="font-serif italic text-4xl sm:text-6xl font-bold mb-6">
          Culinary Gallery
        </h1>
        <p className="font-sans font-light text-base lg:text-lg text-burgundy/80 max-w-2xl mx-auto leading-relaxed">
          A glimpse into our custom catering productions, artisanal presentations, and live chef experiences across Detroit.
        </p>
      </div>

      {/* Photo Grid */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryImages.map((img, index) => (
            <div
              key={index}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden shadow-md border border-gold/30 bg-cream-light"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-burgundy-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div>
                  <p className="font-serif italic text-xl font-bold text-cream">{img.title}</p>
                  <p className="font-sans text-xs text-gold uppercase tracking-wider mt-1">Simpli Gourmet Detroit</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
