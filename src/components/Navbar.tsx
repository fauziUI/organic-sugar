"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-black/70 backdrop-blur-md shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-12">
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-bold text-white"
        >
          IndoGlobal
        </Link>

        {/* Menu */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="#products"
            className="text-white/90 transition hover:text-amber-300"
          >
            Products
          </Link>

          <Link
            href="#packaging"
            className="text-white/90 transition hover:text-amber-300"
          >
            Packaging
          </Link>

          <Link
            href="#why-us"
            className="text-white/90 transition hover:text-amber-300"
          >
            Why Us
          </Link>

          <Link
            href="#spec"
            className="text-white/90 transition hover:text-amber-300"
          >
            Spesification
          </Link>

          <Link
            href="#faq"
            className="text-white/90 transition hover:text-amber-300"
          >
            FAQ
          </Link>

          <Link
            href="#contact"
            className="text-white/90 transition hover:text-amber-300"
          >
            Contact
          </Link>
        </nav>

        {/* CTA */}
        <button className="rounded-xl bg-amber-500 px-5 py-3 font-semibold text-black transition hover:scale-105">
          Get Quote
        </button>
      </div>
    </header>
  );
}