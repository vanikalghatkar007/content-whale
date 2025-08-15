"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 bg-white/80 backdrop-blur ${scrolled ? "shadow-sm" : ""}`}>
      <div className="container container-max mx-auto flex items-center justify-between py-3">
        {/* --- Brand: logo + text --- */}
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          {/* The image is served from /public/logo.png */}
          <Image
            src="/logo.svg"
            alt="Content Whale logo"
            width={28}           // match your Figma size (e.g., 24/28/32)
            height={28}
            className="h-12 w-42 shrink-0"
            priority             // preloads for faster LCP
          />
        </Link>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm text-ink-light">
          <button className="hover:text-ink">Content Solutions ▾</button>
          <button className="hover:text-ink">Resources ▾</button>
          <button className="hover:text-ink">About Us</button>
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center rounded-full bg-yellow-100 px-3 py-1 text-xs font-medium text-yellow-700">
            Rank On AI
          </span>
          <Link href="#contact" className="rounded-xl bg-purple-900 px-4 py-2 text-white hover:bg-primary-600 hover-lift">
            Let’s Talk
          </Link>
        </div>
      </div>
    </header>
  );
}
