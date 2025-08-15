"use client"
import "../globals.css";
import "../../styles/blog.css";
import Link from "next/link";
import Image from "next/image";


import { FaInstagram, FaFacebookF, FaLinkedinIn } from "react-icons/fa";


export default function BlogLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">

        {/* Blog Header */}
        <header className="blog-header border-b border-gray-200 py-4">
          <div className="container mx-auto flex justify-between items-center px-4">
           <Link href="/" className="flex items-center gap-2">
  <Image
    src="/logo-suvit.svg"
    alt="SUVIT Logo"
    width={30} // adjust width as needed
    height={30} // adjust height as needed
  />
  <span className="text-2xl font-bold text-black">SUVIT</span>
</Link>
<nav className="flex items-center justify-between text-gray-700">
  {/* Left Links */}
  <div className="flex space-x-6">
    <Link href="/blog" className="hover:text-indigo-600">Home</Link>
    <Link href="/blog/categories" className="hover:text-indigo-600">Categories</Link>
  </div>

  {/* Right Button */}
  <Link
    href="/"
    className="bg-gradient-to-r from-indigo-600 to-blue-500 text-white font-semibold px-4 py-2 rounded-lg inline-flex items-center gap-2 hover:opacity-90 transition"
  >
    Back to Main Site
  </Link>
</nav>

          </div>
        </header>

        {/* Blog Content with restricted background */}
        <main className="relative">
          <div className="relative overflow-hidden">
            {children}
          </div>
        </main>

        {/* Footer stays clean */}
       <footer className="w-full bg-gradient-to-b from-white to-[#D6F1FF] py-12 px-6">
      {/* Top row: Logo + Social icons */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center mb-10">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Image src="/logo-suvit.svg" alt="SUVIT Logo" width={30} height={30} />
          <div className="flex flex-col">
            <span className="font-bold text-black text-lg">SUVIT</span>
            <span className="text-gray-500 text-sm">Powering CA's office</span>
          </div>
        </div>

        {/* Social Icons */}
        <div className="flex gap-4 mt-4 md:mt-0 text-blue-600">
          <FaInstagram size={20} />
          <FaFacebookF size={20} />
          <FaLinkedinIn size={20} />
        </div>
      </div>

      {/* Footer sections */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8">
        {/* Section 1: CTA */}
        <div className="flex flex-col gap-4">
          <h2 className="text-black font-bold text-lg">
            Welcome to the world's largest CA platform
          </h2>
          <button className="bg-gradient-to-r from-indigo-600 to-blue-500 text-white font-semibold px-6 py-3 rounded-lg inline-flex items-center gap-2 hover:opacity-90 transition">
            Request Callback <span className="text-xl">→</span>
          </button>
        </div>

        {/* Section 2: Product Feature */}
        <div className="flex flex-col gap-2">
          <h3 className="font-semibold text-gray-800">Product Feature</h3>
          <span>GST filing and compliance</span>
          <span>Client communication and practice management</span>
          <span>Data automation</span>
        </div>

        {/* Section 3: Company */}
        <div className="flex flex-col gap-2">
          <h3 className="font-semibold text-gray-800">Company</h3>
          <span>Home</span>
          <span>About</span>
          <span>Careers</span>
          <span>Contact</span>
        </div>

        {/* Section 4: Resources */}
        <div className="flex flex-col gap-2">
          <h3 className="font-semibold text-gray-800">Resources</h3>
          <span>Blogs</span>
          <span>Webinars</span>
          <span>Calculator</span>
          <span>Case Studies</span>
        </div>

        {/* Section 5: Pricing */}
        <div className="flex flex-col gap-2">
          <h3 className="font-semibold text-gray-800">Pricing</h3>
          <span>Use Cases</span>
          <span>Customers</span>
        </div>
      </div>
    </footer>

      </body>
    </html>
  );
}
