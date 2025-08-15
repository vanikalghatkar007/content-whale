"use client";
import { useState } from "react";
import { testimonials } from "@/data/homepage";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const next = () => setI((i + 1) % testimonials.length);
  const prev = () => setI((i - 1 + testimonials.length) % testimonials.length);

  const t = testimonials[i];

  const reviewLogos = [
    { src: "/clutch-icon.png", alt: "Clutch" },
    { src: "/goodfirms-icon.png", alt: "GoodFirms" },
    { src: "/trustpilot-icon.png", alt: "Trustpilot" },
  ];

  return (
    <section className="py-16 section-bg">
      <div className="container container-max mx-auto px-4 grid md:grid-cols-2 gap-8">
        {/* Carousel card */}
        <div className="relative rounded-2xl border border-gray-100 bg-white p-6 shadow-card">
          <div className="text-6xl text-purple-900">❝</div>
          <p className="mt-3 text-ink">{t.text}</p>
          <div className="mt-4 text-sm text-ink-mute">
            {t.name} • {t.date}
          </div>

          {/* Navigation buttons */}
          <div className="absolute -left-3 top-1/2 flex flex-col gap-2">
            <button
              onClick={prev}
              className="h-8 w-8 rounded-full bg-white shadow-soft"
            >
              ‹
            </button>
          </div>
          <div className="absolute -right-3 top-1/2 flex flex-col gap-2">
            <button
              onClick={next}
              className="h-8 w-8 rounded-full bg-white shadow-soft"
            >
              ›
            </button>
          </div>

          {/* Dots */}
          <div className="mt-4 flex gap-2">
            {testimonials.map((_, idx) => (
              <span
                key={idx}
                className={`h-2 w-2 rounded-full ${
                  idx === i ? "bg-primary-500" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Rating summary */}
        <div>
          <h3 className="text-3xl font-semibold">
            Don’t Just Take Our
            <br /> Word for it
          </h3>
          <p className="text-ink-light mt-2">
We’ve been reviewed more than 20,000 times with an average of 4.5 out 5 rating.          </p>

          <div className="mt-6 grid grid-cols-3 gap-4">
            {reviewLogos.map((logo) => (
              <div
                key={logo.alt}
                className="rounded-2xl border border-gray-100 bg-white p-4 shadow-card flex flex-col items-center justify-center"
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="w-16 h-auto object-contain"
                />
                <div className="text-ink-light text-sm mt-2">4.5 ★</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
