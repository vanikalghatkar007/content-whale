"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";

export default function CaseStudyStrip() {
  const slides = [
    {
      img: "/slider-img-1.png",
      logo: "/slider-logo-1.svg",
      title: "KhataBook's Transformation with Content Whale",
      subtitle: "Fintech | Blog writing, Content strategy",
    },
    {
      img: "/slider-img-2.png",
      logo: "/slider-logo-2.svg",
      title: "Putting Heritage Hospitals on the Map",
      subtitle: "Healthcare | Website Content",
    },
    {
      img: "/slider-img-3.png",
      logo: "/slider-logo-3.png",
      title: "Helping XYZ Grow with Strategy",
      subtitle: "Corporate | Content marketing",
    },
  ];

  return (
    <section
      className="py-12"
      style={{
        backgroundImage: "url('/mention-bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-8 items-center">
        {/* Left Section */}
        <div className="rounded-2xl p-6">
          <h3 className="text-2xl md:text-3xl font-semibold leading-snug">
            Expert Content Writing Solutions
          </h3>
          <p className="text-gray-600 mt-3 text-sm md:text-base">
            Providing real-world results. Few case studies to look at.
          </p>
          <button className="mt-5 rounded-lg bg-purple-900 px-4 py-2 text-white text-sm md:text-base hover:bg-purple-800">
            Want to Know More?
          </button>
        </div>

        {/* Right Swiper */}
        <div className="relative">
          <Swiper
            modules={[Navigation]}
            navigation
            breakpoints={{
              0: { slidesPerView: 1, spaceBetween: 10 }, // mobile full card
              480: { slidesPerView: 1.2, spaceBetween: 10 }, // slightly peek next
              640: { slidesPerView: 1.3, spaceBetween: 12 },
              768: { slidesPerView: 1.5, spaceBetween: 14 },
              1024: { slidesPerView: 1.8, spaceBetween: 16 },
            }}
            style={{ paddingRight: "1rem" }}
          >
            {slides.map((slide, index) => (
              <SwiperSlide key={index}>
                <div
                  className="rounded-lg overflow-hidden shadow-md bg-white flex flex-col mx-auto"
                  style={{
                    width: "90%", // shrink for mobile
                    maxWidth: "240px", // desktop size
                    minHeight: "280px", // shorter on small screens
                  }}
                >
                  {/* Logo & Title */}
                  <div className="p-3 flex items-center gap-2">
                    <img
                      src={slide.logo}
                      alt="logo"
                      className="w-8 h-8 md:w-10 md:h-10 object-contain"
                    />
                    <div>
                      <p className="text-xs text-gray-500">{slide.subtitle}</p>
                      <h4 className="mt-0.5 font-semibold text-sm md:text-base">
                        {slide.title}
                      </h4>
                    </div>
                  </div>

                  {/* Image */}
                  <div className="flex-1 flex items-center justify-center p-2">
                    <img
                      src={slide.img}
                      alt={slide.title}
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
