"use client";

export default function StayUpdatedSection() {
  return (
    <section
      className="flex flex-col md:flex-row items-center justify-between mx-auto shadow-[0_2.66667px_5.33333px_-2.66667px_rgba(23,24,24,0.08),0_7.11111px_17.7778px_-3.55556px_rgba(23,24,24,0.12)] w-full"
      style={{
        background: "linear-gradient(90deg, #595dadff 0%, #c6c6ecff 100%)",
        padding: "56px 24px", // default padding for small screens
        height: "auto", // height adjusts for smaller screens
        gap: "2rem",
      }}
    >
      {/* Left Text */}
      <div className="text-white flex flex-col justify-center md:w-1/2 mb-6 md:mb-0">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2">
          Stay Up to Date!
        </h2>
        <p className="text-gray-200 text-sm sm:text-base md:text-base">
          The industry insight you need delivered to your inbox monthly.
        </p>
      </div>

      {/* Right Input */}
      <div className="flex justify-start md:justify-end w-full md:w-1/2">
        <div className="flex w-full max-w-md">
          <input
            type="email"
            placeholder="Email Address"
            className="flex-1 px-4 py-3 bg-white rounded-l-lg border-none outline-none text-gray-700"
          />
          <button className="px-6 py-3 rounded-r-lg bg-gradient-to-r from-indigo-600 to-blue-500 text-white font-semibold hover:opacity-90 transition">
            Subscribe
          </button>
        </div>
      </div>
    </section>
  );
}
