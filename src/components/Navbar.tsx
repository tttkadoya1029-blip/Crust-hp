"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

const navLinks = [
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit Us", href: "#location" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-sm shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden ring-2 ring-crust-red/20 group-hover:ring-crust-red transition-all duration-200">
              <Image
                src="/images/logo.jpg"
                alt="Beyond D' Crust Baguio City Logo"
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="hidden sm:block">
              <p
                className={`font-black text-sm leading-tight transition-colors duration-300 ${
                  scrolled ? "text-crust-dark" : "text-white drop-shadow-lg"
                }`}
              >
                Beyond D&apos; Crust
              </p>
              <p
                className={`text-xs font-semibold transition-colors duration-300 ${
                  scrolled ? "text-crust-red" : "text-crust-orange"
                }`}
              >
                Baguio City
              </p>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`font-semibold text-sm transition-colors duration-200 hover:text-crust-red ${
                  scrolled ? "text-crust-dark" : "text-white drop-shadow"
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://web.facebook.com/p/Beyond-The-Crust-Baguio-City-61577438518701/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-sm py-2.5 px-5"
            >
              Message Us
            </a>
          </nav>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${
              scrolled
                ? "text-crust-dark hover:bg-gray-100"
                : "text-white hover:bg-white/10"
            }`}
            aria-label="Toggle menu"
          >
            <div className="w-6 flex flex-col gap-1.5">
              <span
                className={`block h-0.5 rounded transition-all duration-300 ${
                  menuOpen ? "rotate-45 translate-y-2 bg-crust-red" : scrolled ? "bg-crust-dark" : "bg-white"
                }`}
              />
              <span
                className={`block h-0.5 rounded transition-all duration-300 ${
                  menuOpen ? "opacity-0" : scrolled ? "bg-crust-dark" : "bg-white"
                }`}
              />
              <span
                className={`block h-0.5 rounded transition-all duration-300 ${
                  menuOpen ? "-rotate-45 -translate-y-2 bg-crust-red" : scrolled ? "bg-crust-dark" : "bg-white"
                }`}
              />
            </div>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-white rounded-2xl shadow-xl mb-4 overflow-hidden border border-gray-100">
            <nav className="flex flex-col py-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="px-6 py-3.5 text-crust-dark font-semibold hover:bg-crust-cream hover:text-crust-red transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="px-4 py-3 border-t border-gray-100">
                <a
                  href="https://web.facebook.com/p/Beyond-The-Crust-Baguio-City-61577438518701/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="btn-primary text-sm block text-center"
                >
                  Message Us on Facebook
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
