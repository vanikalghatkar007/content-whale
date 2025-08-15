import Image from "next/image";
import { features } from "@/data/homepage";

export default function TopFeatures() {
  return (
    <section className="py-16">
      <div className="container container-max mx-auto px-4">
        <h2 className="text-center sm:text-2xl md:text-3xl lg:text-4xl font-semibold font-['Times_New_Roman']">
          Top Features of Content Whale’s{" "}
          <span className="grad-text">Content Writing Services</span>
        </h2>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, index) => (
            <article
              key={f.title}
              className="rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-card flex flex-col items-center"
            >
              {/* Logo */}
              <Image
                src={`/trust${index + 1}.svg`}
                alt={`${f.title} logo`}
                width={60}
                height={60}
                className="mx-auto"
              />

              {/* Title */}
              <h3 className="mt-4 font-semibold text-lg">{f.title}</h3>

              {/* Description */}
              <p className="mt-2 text-sm text-ink-light">{f.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
