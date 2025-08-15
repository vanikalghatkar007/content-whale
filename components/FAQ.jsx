"use client";
import { faqs } from "@/data/homepage";
import { useState } from "react";

/** Accessible accordion for FAQs */
export default function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="py-12">
      <div className="container container-max mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-semibold text-center">Content Writing Agency FAQs</h2>

        <div className="mt-8 grid md:grid-cols-2 gap-6">
          {faqs.map((f, idx) => (
            <div key={f.q} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-card">
              <button
                className="flex w-full items-center justify-between text-left"
                onClick={() => setOpen(open === idx ? -1 : idx)}
                aria-expanded={open === idx}
              >
                <span className="font-medium">{f.q}</span>
                <span className="text-ink-mute">{open === idx ? "–" : "+"}</span>
              </button>
              {open === idx && <p className="mt-2 text-sm text-ink-light">{f.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
