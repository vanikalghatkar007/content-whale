"use client";

import Image from "next/image";

export default function BenefitsCTA() {
  return (
    <section
      className="w-[90%] mx-auto rounded-xl flex items-center justify-between px-10 py-6"
      style={{
        background: "linear-gradient(98.42deg, #2B56D6 1.52%, #499EF0 53.95%, #5CC9FF 85.52%)",
        height: "412px",
      }}
    >
      {/* Left Side */}
      <div className="flex flex-col justify-center gap-6 max-w-lg">
        <h2 className="text-white text-3xl md:text-4xl font-bold">
          Enjoy the Benefits of Sweet Smart Automation Firsthand
        </h2>
        <button className="w-max px-6 py-3 bg-white/20 hover:bg-white/30 border border-white rounded-lg text-white font-medium flex items-center gap-2 transition">
          Explore Insights
          <span className="text-xl">{`→`}</span>
        </button>
      </div>

      {/* Right Side */}
      <div className="flex-shrink-0">
        <Image
          src="/s_common-cta.webp" // reference from public folder directly
          alt="CTA Image"
          width={400} // adjust as needed
          height={400}
          className="object-contain"
        />
      </div>
    </section>
  );
}
