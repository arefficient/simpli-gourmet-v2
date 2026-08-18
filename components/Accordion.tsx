"use client";

import React, { useState } from "react";

interface AccordionItem {
  id: string;
  title: string;
  description: string;
  details?: string[];
}

interface AccordionProps {
  items: AccordionItem[];
}

export default function Accordion({ items }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id || null);

  const toggleItem = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="w-full">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="border-t border-burgundy/20 last:border-b">
            <button
              onClick={() => toggleItem(item.id)}
              className="w-full py-6 flex items-center justify-between text-left group focus:outline-none"
              aria-expanded={isOpen}
            >
              <span className="font-serif italic text-2xl md:text-3xl font-normal text-burgundy group-hover:text-gold transition-colors">
                {item.title}
              </span>
              <span className="w-8 h-8 rounded-full border border-burgundy/30 flex items-center justify-center text-burgundy group-hover:bg-burgundy group-hover:text-cream transition-all duration-300">
                <span className={`transform transition-transform duration-300 text-lg font-light ${isOpen ? "rotate-45" : ""}`}>
                  +
                </span>
              </span>
            </button>
            <div
              className={`overflow-hidden transition-all duration-500 ease-in-out ${
                isOpen ? "max-h-96 pb-6 opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              <p className="text-burgundy/80 font-light leading-relaxed text-base md:text-lg pr-8">
                {item.description}
              </p>
              {item.details && item.details.length > 0 && (
                <ul className="mt-3 space-y-1 text-sm text-burgundy/70">
                  {item.details.map((detail, idx) => (
                    <li key={idx} className="flex items-center space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
