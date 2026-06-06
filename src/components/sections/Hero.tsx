"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden" id="home">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-bg.png"
          alt="Kanuma Hero Image"
          fill
          priority
          className="object-cover"
        />
        {/* Subtle gradient overlay to ensure buttons are visible */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10" />
      </div>

      {/* Content - Just the buttons since text is in the image */}
      <div className="relative z-20 h-full flex flex-col justify-end pb-32 px-4 md:px-16 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 w-full md:w-auto md:ml-12"
        >
          <Link
            href="#reservations"
            className="px-8 py-4 bg-[#C19A6B] text-[#2D231F] font-medium tracking-wide hover:bg-[#F5F0E6] transition-all duration-300 text-center"
          >
            Reserve a Table
          </Link>
          <Link
            href="#menu"
            className="px-8 py-4 border border-white text-white font-medium tracking-wide hover:bg-white hover:text-[#2D231F] transition-all duration-300 text-center bg-black/20 backdrop-blur-sm"
          >
            Explore Menu
          </Link>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <span className="text-white/70 text-xs uppercase tracking-widest mb-2 font-light">Scroll</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-[1px] h-12 bg-gradient-to-b from-white/70 to-transparent"
        />
      </motion.div>
    </section>
  );
}
