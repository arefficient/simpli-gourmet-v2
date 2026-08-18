"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, CheckCircle } from "lucide-react";

const PACKAGE_INFO: Record <
  string,
  { label: string; perGuest: number | null; minGuests: number; maxGuests: number }
> = {
  repass: { label: "Repass Package ($499 / 40 guests)", perGuest: 12.5, minGuests: 20, maxGuests: 100 },
  hibachi: { label: "Hibachi Experience ($599 / 35 guests)", perGuest: 17, minGuests: 20, maxGuests: 60 },
  corporate: { label: "Corporate Catering (Custom)", perGuest: null, minGuests: 10, maxGuests: 200 },
  private: { label: "Private Chef Experience", perGuest: null, minGuests: 2, maxGuests: 20 },
  fullservice: { label: "Full-Service Event Production", perGuest: null, minGuests: 20, maxGuests: 300 },
};

const DIETARY_OPTIONS = [
  "Vegetarian",
  "Vegan",
  "Gluten-Free",
  "Dairy-Free",
  "Nut Allergy",
  "Shellfish Allergy",
  "Halal",
  "Kosher",
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventDate: "",
    guestCount: 40,
    packageInterest: "repass",
    dietaryRestrictions: [] as string[],
    dietaryOther: "",
    message: "",
  });

  const currentPackage = PACKAGE_INFO[formData.packageInterest];
  const estimatedPrice = currentPackage.perGuest
    ? (currentPackage.perGuest * formData.guestCount).toFixed(2)
    : null;

  const adjustGuestCount = (delta: number) => {
    setFormData((prev) => {
      const next = Math.min(
        currentPackage.maxGuests,
        Math.max(currentPackage.minGuests, prev.guestCount + delta)
      );
      return { ...prev, guestCount: next };
    });
  };

  const handlePackageChange = (value: string) => {
    const info = PACKAGE_INFO[value];
    setFormData((prev) => ({
      ...prev,
      packageInterest: value,
      guestCount: info.minGuests,
    }));
  };

  const toggleDietary = (option: string) => {
    setFormData((prev) => ({
      ...prev,
      dietaryRestrictions: prev.dietaryRestrictions.includes(option)
        ? prev.dietaryRestrictions.filter((d) => d !== option)
        : [...prev.dietaryRestrictions, option],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          estimatedPrice,
          packageLabel: currentPackage.label,
        }),
      });

      if (!res.ok) throw new Error("Failed to submit");
      setSubmitted(true);
    } catch {
      setError("Something went wrong sending your request. Please try again or call us directly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-cream text-burgundy py-16 lg:py-24">
      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center mb-20">
        <span className="text-xs uppercase tracking-[0.3em] text-gold font-sans font-semibold mb-3 block">
          Start Your Booking
        </span>
        <h1 className="font-serif italic text-4xl sm:text-6xl font-bold mb-6">
          Request a Quote
        </h1>
        <p className="font-sans font-light text-base lg:text-lg text-burgundy/80 max-w-2xl mx-auto leading-relaxed">
          Allow Simpli Gourmet to elevate your upcoming Detroit event with refined culinary artistry.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        {/* Contact Info & Details (5 cols) */}
        <div className="lg:col-span-5 space-y-10">
          <div className="bg-cream-light border border-gold/30 rounded-2xl p-8 lg:p-10 shadow-sm space-y-8">
            <h2 className="font-serif italic text-3xl font-bold">Detroit Concierge</h2>
            <p className="font-sans font-light text-sm text-burgundy/80 leading-relaxed">
              We coordinate luxury catering and private chef experiences throughout the Detroit Metropolitan area and Southeast Michigan.
            </p>

            <ul className="space-y-6 font-sans font-light text-sm">
              <li className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-burgundy text-gold flex items-center justify-center shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <strong className="block font-medium text-burgundy">Service Area</strong>
                  <span className="text-burgundy/80">Detroit, MI & Surrounding Suburbs</span>
                </div>
              </li>

              <li className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-burgundy text-gold flex items-center justify-center shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <strong className="block font-medium text-burgundy">Direct Line</strong>
                  <span className="text-burgundy/80">(313) 555-GOURMET</span>
                </div>
              </li>

              <li className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-burgundy text-gold flex items-center justify-center shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <strong className="block font-medium text-burgundy">Email Concierge</strong>
                  <span className="text-burgundy/80">SimpliGourmet@aol.com</span>
                </div>
              </li>
            </ul>

            <div className="pt-6 border-t border-gold/20">
              <p className="font-serif italic text-sm text-gold">
                &ldquo;Prompt response guaranteed within 24 business hours.&rdquo;
              </p>
            </div>
          </div>
        </div>

        {/* Quote Request Form (7 cols) */}
        <div className="lg:col-span-7">
          <div className="bg-cream-light border border-gold/30 rounded-2xl p-8 lg:p-12 shadow-sm">
            {submitted ? (
              <div className="text-center py-16 space-y-6">
                <div className="w-16 h-16 mx-auto rounded-full bg-burgundy text-gold flex items-center justify-center">
                  <CheckCircle size={32} />
                </div>
                <h3 className="font-serif italic text-3xl font-bold">Quote Request Received</h3>
                <p className="font-sans font-light text-sm text-burgundy/80 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="font-medium text-burgundy">{formData.name}</strong>. Chef Simpli&apos;s concierge team has received your inquiry for your event on {formData.eventDate || "upcoming date"}. We will be in touch within 24 hours.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="rounded-full bg-burgundy text-cream px-8 py-3.5 text-xs uppercase tracking-widest font-medium hover:bg-burgundy-dark transition-all shadow-sm"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="font-serif italic text-2xl lg:text-3xl font-bold mb-2">
                  Event Inquiry Form
                </h3>
                <p className="font-sans font-light text-xs text-burgundy/70 mb-8">
                  Please provide your event details below to receive a customized quote.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-widest font-semibold text-burgundy mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Victoria Sterling"
                      className="w-full bg-cream border border-gold/40 rounded-xl px-4 py-3.5 text-sm text-burgundy placeholder:text-burgundy/40 focus:outline-none focus:border-burgundy"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest font-semibold text-burgundy mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="victoria@example.com"
                      className="w-full bg-cream border border-gold/40 rounded-xl px-4 py-3.5 text-sm text-burgundy placeholder:text-burgundy/40 focus:outline-none focus:border-burgundy"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-widest font-semibold text-burgundy mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(313) 000-0000"
                      className="w-full bg-cream border border-gold/40 rounded-xl px-4 py-3.5 text-sm text-burgundy placeholder:text-burgundy/40 focus:outline-none focus:border-burgundy"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest font-semibold text-burgundy mb-2">
                      Event Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.eventDate}
                      onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                      className="w-full bg-cream border border-gold/40 rounded-xl px-4 py-3.5 text-sm text-burgundy focus:outline-none focus:border-burgundy"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest font-semibold text-burgundy mb-2">
                    Package Interest *
                  </label>
                  <select
                    value={formData.packageInterest}
                    onChange={(e) => handlePackageChange(e.target.value)}
                    className="w-full bg-cream border border-gold/40 rounded-xl px-4 py-3.5 text-sm text-burgundy focus:outline-none focus:border-burgundy"
                  >
                    {Object.entries(PACKAGE_INFO).map(([key, info]) => (
                      <option key={key} value={key}>
                        {info.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest font-semibold text-burgundy mb-2">
                    Guest Count *
                  </label>
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => adjustGuestCount(-5)}
                      className="w-11 h-11 shrink-0 rounded-full border border-gold/50 text-burgundy font-bold hover:bg-burgundy hover:text-cream transition-all"
                    >
                      −
                    </button>
                    <div className="flex-1 text-center bg-cream border border-gold/40 rounded-xl px-4 py-3.5 text-sm font-semibold text-burgundy">
                      {formData.guestCount} guests
                    </div>
                    <button
                      type="button"
                      onClick={() => adjustGuestCount(5)}
                      className="w-11 h-11 shrink-0 rounded-full border border-gold/50 text-burgundy font-bold hover:bg-burgundy hover:text-cream transition-all"
                    >
                      +
                    </button>
                  </div>
                  <p className="mt-2 text-xs text-burgundy/60">
                    {estimatedPrice
                      ? `Estimated starting price: $${estimatedPrice} (final quote confirmed by Chef Simpli)`
                      : "Custom pricing — Chef Simpli will follow up with a tailored quote"}
                  </p>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest font-semibold text-burgundy mb-2">
                    Dietary Restrictions
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {DIETARY_OPTIONS.map((option) => (
                      <label
                        key={option}
                        className="flex items-center gap-2 text-xs text-burgundy/80 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={formData.dietaryRestrictions.includes(option)}
                          onChange={() => toggleDietary(option)}
                          className="accent-burgundy w-4 h-4"
                        />
                        {option}
                      </label>
                    ))}
                  </div>
                  <input
                    type="text"
                    value={formData.dietaryOther}
                    onChange={(e) => setFormData({ ...formData, dietaryOther: e.target.value })}
                    placeholder="Other dietary needs..."
                    className="w-full mt-3 bg-cream border border-gold/40 rounded-xl px-4 py-3 text-sm text-burgundy placeholder:text-burgundy/40 focus:outline-none focus:border-burgundy"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest font-semibold text-burgundy mb-2">
                    Event Details & Special Requests
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your venue or specific vision..."
                    className="w-full bg-cream border border-gold/40 rounded-xl px-4 py-3.5 text-sm text-burgundy placeholder:text-burgundy/40 focus:outline-none focus:border-burgundy resize-none"
                  ></textarea>
                </div>

                {error && (
                  <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                    {error}
                  </p>
                )}

                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-full bg-burgundy text-cream py-4 text-xs font-semibold uppercase tracking-widest hover:bg-burgundy-dark transition-all shadow-md disabled:opacity-60"
                  >
                    {submitting ? "Sending..." : "Submit Quote Request"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}