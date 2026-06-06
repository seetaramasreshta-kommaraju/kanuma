"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Menu", href: "#menu" },
    { name: "Gallery", href: "#gallery" },
    { name: "Reviews", href: "#reviews" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-[#EAD8C0] shadow-md py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex flex-col items-center group">
            <span className={`font-telugu text-2xl font-bold tracking-wider ${isScrolled ? "text-[#2D231F]" : "text-white group-hover:text-[#F5F0E6]"} transition-colors`}>
              కనుమ
            </span>
            <span className={`font-heading text-lg uppercase tracking-widest ${isScrolled ? "text-[#4A3628]" : "text-white group-hover:text-[#F5F0E6]"} transition-colors`}>
              Kanuma
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex space-x-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm tracking-wide transition-colors hover:text-[#C19A6B] ${
                    isScrolled ? "text-[#2D231F]" : "text-white"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <Link
              href="#reservations"
              className={`px-6 py-2 border transition-all duration-300 hover:bg-[#C19A6B] hover:text-white hover:border-[#C19A6B] ${
                isScrolled
                  ? "border-[#4A3628] text-[#4A3628]"
                  : "border-white text-white"
              }`}
            >
              Reserve a Table
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`${isScrolled ? "text-[#2D231F]" : "text-white"}`}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-[#EAD8C0] shadow-lg py-6 px-4 md:hidden flex flex-col space-y-4 border-t border-[#C19A6B]/20"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-[#2D231F] text-lg font-medium hover:text-[#C19A6B] transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="#reservations"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-4 px-6 py-3 bg-[#4A3628] text-white text-center font-medium hover:bg-[#C19A6B] transition-colors"
            >
              Reserve a Table
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
