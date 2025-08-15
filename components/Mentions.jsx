export default function Mentions() {
  const awards = Array.from({ length: 12 }, (_, i) => `/award${i + 1}.png`);

  return (
    <section
      className="py-16 bg-cover bg-center"
      style={{ backgroundImage: "url('/mention-bg.png')" }}
    >
      <div className="container container-max mx-auto px-4">
        <h2 className="sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-center">
          Featured Mentions & Publications
        </h2>
        <p className="text-center text-ink-light mt-2">
          From AMA to Forbes, mentioned in reputed journals and publications.
        </p>

        <div className="mt-8 grid grid-cols-4 gap-6">
          {awards.map((src, index) => (
            <div
              key={index}
              className="h-20 rounded-xl border border-gray-100 bg-white shadow-soft flex items-center justify-center"
            >
              <img
                src={src}
                alt={`Award ${index + 1}`}
                className="max-h-16 object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
