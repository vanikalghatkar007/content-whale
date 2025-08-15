"use client";
import { useMemo, useState } from "react";

const TABS = ["Content Writing", "SEO Writing", "Translation"];
const BASE_RATES = {
  "Content Writing": 0.4,
  "SEO Writing": 0.6,
  "Translation": 0.3,
};

export default function PricingCalculator() {
  const [tab, setTab] = useState(TABS[0]);
  const [service, setService] = useState("Service Type");
  const [words, setWords] = useState(500);

  const price = useMemo(() => {
    const rate = BASE_RATES[tab] || 0.4;
    return (Number(words || 0) * rate).toFixed(2);
  }, [tab, words]);

  return (
    <section
      className="py-16 md:py-20 bg-cover bg-center"
      style={{ backgroundImage: "url('/mentioned-bg.png')" }}
    >
      <div className="container container-max mx-auto px-4">
        <h2 className="text-center sm:text-2xl md:text-3xl lg:text-4xl  font-semibold font-['Times_New_Roman']">
          Industry-Leading Quality at Affordable Rates
        </h2>
        <p className="text-center text-ink-light mt-2">
          Starting at 1.5/word for content writing solutions. No contracts, no commitments.
        </p>

        {/* Tabs */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-full px-4 py-2 text-sm ${
                tab === t
                  ? "bg-purple-900 text-white"
                  : "bg-gray-100 text-ink"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Calculator card with What's Included inside */}
        <div
          className="mt-8 rounded-2xl border border-gray-300 shadow-card p-6"
          style={{
            background:
              "linear-gradient(135deg, rgba(245, 241, 246, 0.9), rgba(249, 248, 250, 0.9))",
          }}
        >
          <div className="grid md:grid-cols-3 gap-6 items-start">
            {/* Calculator */}
            <div className="md:col-span-2">
              <h3 className="font-semibold mb-5">
                Calculate your pricing for content
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-ink-mute">Content type</label>
                  <select
                    className="mt-1 w-full rounded-xl border border-black-200 px-3 py-2"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                  >
                    <option>Service Type</option>
                    <option>Blogs</option>
                    <option>Website Copy</option>
                    <option>Social Posts</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm text-ink-mute">Word Count</label>
                  <input
                    type="number"
                    className="mt-1 w-full rounded-xl border border-black-200 px-3 py-2"
                    value={words}
                    onChange={(e) => setWords(e.target.value)}
                    min={100}
                  />
                  <p className="text-xs text-ink-mute mt-1">recommended</p>
                </div>
              </div>

              {/* Price number */}
              <div className="mt-6">
                <p className="text-sm text-ink-mute">Your price</p>
                <div className="text-6xl grad-text">₹ {price}</div>
                <p className="text-xs text-ink-mute">Rupees</p>
              </div>
            </div>

            {/* What's Included */}
            <aside>
              <h4 className="font-semibold mb-3">What’s Included</h4>
              <ul className="space-y-2 text-sm">
                {[
                  "SEO-Optimization",
                  "0% Plagiarism [With Report]",
                  "100% AI-free content",
                  "Free revisions",
                  "48 hours delivery",
                ].map((i) => (
                  <li key={i} className="flex items-start gap-2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 text-black mt-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
              <button className="mt-6 w-full rounded-xl bg-primary-500 py-2.5 text-white hover:bg-primary-600 hover-lift">
                Get Started
              </button>
            </aside>
          </div>
        </div>

        {/* Purple assistance banner */}
        <div className="mt-6 rounded-2xl bg-gradient-to-r from-purple-900 to-accent-400 p-[1px]">
          <div
            className="rounded-2xl bg-white/5 px-6 py-6 text-white"
            style={{
              background:
                "linear-gradient(90deg, rgba(54, 37, 109, 0.9), rgba(105, 31, 208, 0.9))",
            }}
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-lg font-medium">
                Are you looking for personalized assistance?
              </p>
              <a
                href="#contact"
                className="rounded-xl bg-white text-black px-4 py-2 hover-lift"
              >
                Talk to our experts →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
