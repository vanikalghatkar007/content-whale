"use client";

import dynamic from "next/dynamic";
import StayUpdatedSection from "@/components/StayUpdatedSection";
import BlogCardGrid from "@/components/BlogCardGrid";
import BenefitsCTA from "@/components/BenefitsCTA";

// Dynamically load blog list client-side
const BlogListClient = dynamic(() => import("@/components/BlogListClient"), { ssr: false });

export default function BlogPage() {
  return (
    <main className="relative min-h-screen bg-blue-50">
      {/* Gradient Ellipse Background starting below header */}
     <div
  className="absolute w-[1752px] h-[1752px] rounded-full left-[50%] -translate-x-1/2"
  style={{
    top: "240px", // start below the hero header
    background: "linear-gradient(180deg, #0d0f33 0%, #000066 100%)",
    zIndex: -10,
  }}
/>


      {/* Hero Section */}
      <div className="bg-gradient-to-b from-blue-100 to-blue-500 rounded-b-4xl">

      <section className="py-16 text-center relative z-10">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          Stay Updated with Suvit’s Expert Insights
        </h1>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Learn about the latest trends in GST, accounting automation, and CA best practices.
        </p>

        {/* Email Subscription */}
        <div className="mt-8 flex justify-center">
          <div className="rounded-lg bg-white p-2 shadow-md flex items-center w-full max-w-md">
            <input
              type="email"
              placeholder="Email Address"
              className="flex-1 px-4 py-3 border-none outline-none text-gray-700"
            />
            <button className="ml-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-3">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Tag Filters */}
      <section className="py-4 text-center relative z-10">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          Filters based on tags
        </h2>
        <div className="flex flex-wrap justify-center gap-2 max-w-lg mx-auto">
          {["All", "Tag 1", "Tag 2", "Tag 3", "Tag 4", "Tag 5"].map((tag) => (
            <button
              key={tag}
              className="px-4 py-1 rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-600 hover:text-white transition text-sm"
            >
              {tag}
            </button>
          ))}
        </div>
      </section>

      {/* Blog Card */}
      <section className="relative z-10 flex justify-center py-12">
        <div className="flex w-[85%] bg-white shadow-lg rounded-lg overflow-hidden">
          {/* Left Content */}
          <div className="w-[70%] p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                The Future of Accounting Automation: Trends to Watch
              </h3>

              {/* Tags */}
              <div className="flex gap-2 mb-4">
                {["Tag 1", "Tag 2", "Tag 3"].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-gray-100 text-gray-800 text-xs rounded-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Description */}
              <p className="text-gray-700 mb-4">
                Explore how automation is transforming accounting practices across industries, improving efficiency, accuracy, and reducing manual workload for CAs. Learn about key tools and future predictions for the sector.
              </p>
            </div>

            {/* Author + Date */}
            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center gap-3">
                <img 
                  src="https://randomuser.me/api/portraits/men/75.jpg" 
                  alt="Author" 
                  className="w-10 h-10 rounded-full" 
                />
                <span className="text-gray-700 font-medium">Rohit Kadam</span>
              </div>
              <span className="text-gray-500 text-sm">Aug 15, 2025</span>
            </div>
          </div>

          {/* Right Image */}
          <div className="w-[30%]">
            <img
              src="/blog-1.webp"
              alt="Blog"
              className="object-cover w-full h-full"
            />
          </div>
        </div>
      </section>
            </div>


      {/* Blog Articles */}
      <section className="container mx-auto px-4 py-12 relative z-10">
        <BlogListClient/>
      </section>

      <StayUpdatedSection />
<BlogCardGrid/>
<BenefitsCTA/>
    </main>
    
  );
}
