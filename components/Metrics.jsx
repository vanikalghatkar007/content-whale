import { metrics } from "@/data/homepage";

export default function Metrics() {
  return (
    <section className="py-12">
      <div className="container container-max mx-auto px-4 text-center">
        <h3 className="sm:text-2xl md:text-3xl lg:text-4xl font-semibold mb-6 font-['Times_New_Roman']">We are PROUD to say that we have:</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {metrics.map((m) => (
            <div key={m.k} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-card">
              <div className="text-6xl grad-text">{m.k}</div>
              <div className="text-sm text-ink-light mt-1">{m.v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
