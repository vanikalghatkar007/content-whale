export default function FinalCTA() {
  return (
    <section id="contact" className="py-16">
      <div className="container container-max mx-auto px-4">
        <div className="rounded-[28px] border border-purple-100 bg-white p-10 shadow-soft relative">
          <div className="absolute inset-0 rounded-[28px] -z-10 blur-2xl"
               style={{ boxShadow: "0 0 120px 20px rgba(107,60,255,0.25)" }} />
          <div className="text-center">
            <div className="mx-auto mb-3 h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">📞</div>
            <h3 className="text-2xl md:text-3xl font-semibold">So, let’s start, shall we?</h3>
            <button className="mt-4 rounded-xl bg-purple-900 px-5 py-3 text-white hover:bg-primary-600 hover-lift">
              Connect me to an expert!
            </button>
            <div className="mt-4 flex items-center justify-center gap-6 text-sm text-ink-light">
              <span>⭐ Best quality</span><span>🏅 Top experts</span><span>⚡ Quickest delivery</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
