"use client"
import "./globals.css";
import { usePathname } from "next/navigation";

import { Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { use } from "react";

const inter = Inter({ subsets: ["latin"], display: "swap" });


export default function RootLayout({ children }) {
    const pathname = usePathname();
  const isBlog = pathname.startsWith("/blog");
  return (
    <html lang="en" className={inter.className}>
      <body className="text-ink bg-white antialiased">
        {!isBlog && <Header />}
        <main>{children}</main>
        {!isBlog && <Footer />}
      </body>
    </html>
  );
}
