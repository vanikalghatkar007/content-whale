import { solutions } from "@/data/homepage";

export default function SolutionsGrid() {
  const images = ["/need1.png", "/need2.png", "/need3.png"];
  const titleColors = ["text-purple-800", "text-blue-600", "text-orange-500"];

  return (
    <section className="py-8 sm:py-10 md:py-16">
      <div className="container container-max mx-auto px-4">
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-center font-semibold text-ink font-['Times_New_Roman']">
          Choose the Solution that{" "}
          <span className="grad-text">Best Suits You</span>
        </h2>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {solutions.map((s, idx) => (
            <article
              key={s.title}
              className="rounded-2xl border border-gray-100 bg-white p-4 sm:p-5 md:p-6 shadow-card hover-lift flex flex-col justify-between"
            >
              {/* Top section: Icon + Title */}
              <div>
                <div className="text-xl sm:text-2xl">{s.tag}</div>
                <h3
                  className={`mt-3 text-lg sm:text-xl font-semibold ${titleColors[idx]}`}
                >
                  {s.title}
                </h3>
              </div>

              {/* Bottom section: Image */}
              <div className="mt-4">
                <img
                  src={images[idx]}
                  alt={s.title}
                  className="w-full h-auto rounded-lg object-contain"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
