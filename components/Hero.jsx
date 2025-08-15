import Link from "next/link";
import Image from "next/image";

/** Gradient hero like your first screenshot */
export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-purple-100 via-white to-orange-100">
      <div className="container container-max mx-auto px-4 py-12 md:py-20 lg:py-24">
        {/* Intro text */}
        <p className="text-xs sm:text-sm text-yellow-500 mb-2 text-center">
          We bring you,
        </p>

        {/* Heading */}
        <h1
          className="font-bold leading-tight text-ink text-center font-['Times_New_Roman'] 
          text-3xl sm:text-4xl md:text-5xl lg:text-7xl"
        >
          Textual Content Solutions For
          <br />
          <span className="grad-text block mt-4 text-3xl sm:text-4xl md:text-5xl lg:text-7xl">
            All Business Communications!
          </span>
        </h1>

        {/* Subheading */}
        <p className="mt-6 text-sm sm:text-base md:text-lg lg:text-xl text-ink-gray max-w-3xl mx-auto text-center">
          We provide professional content writing, SEO content, and translation
          services for effective communication, maximum reach, and global
          impact.
        </p>

        {/* Button + Trusted Text */}
        <div className="mt-6 flex flex-col items-center gap-3 text-center">
          <Link
            href="#contact"
            className="rounded-xl bg-purple-950 px-6 py-3 text-white font-semibold shadow-lg hover:bg-purple-900 hover:scale-105 transition-transform duration-200 text-sm sm:text-base"
          >
            Connect Us
          </Link>
          <span className="text-xs sm:text-sm mt-12 text-ink-light">
            Trusted by{" "}
            <span className="text-yellow-400 font-semibold">
              2,000+ Brands
            </span>
          </span>
        </div>

        {/* Trusted logos row */}
        <div className="mt-8 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-8 gap-4 sm:gap-6 opacity-80">
          {[...Array(8)].map((_, index) => (
            <div key={index} className="h-8 sm:h-10 flex items-center justify-center">
              <Image
                src={`/brand${index + 1}.svg`}
                alt={`Brand ${index + 1}`}
                width={80}
                height={32}
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
