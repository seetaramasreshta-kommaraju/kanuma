"use client";

import { motion } from "framer-motion";

export function CulturalStorytelling() {
  return (
    <section className="py-32 bg-[#4A3628] text-[#F5F0E6] relative overflow-hidden text-center">
      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="flex justify-center mb-8"
        >
          {/* Subtle Motif / Decoration */}
          <div className="w-24 h-24 border border-[#C19A6B]/30 rounded-full flex items-center justify-center relative">
            <div className="w-16 h-16 border border-[#C19A6B]/50 rounded-full rotate-45 flex items-center justify-center">
               <span className="text-[#C19A6B] font-telugu text-xl">క</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="font-heading text-4xl md:text-5xl text-[#C19A6B] mb-8">The Spirit of Kanuma</h2>
          <p className="text-xl md:text-2xl leading-relaxed font-light text-[#EAD8C0]">
            Inspired by the traditions, celebrations, and culinary heritage of Andhra Pradesh, Kanuma brings together timeless hospitality, authentic flavors, and contemporary elegance to create a truly memorable dining experience.
          </p>
        </motion.div>
      </div>

      {/* Background patterns */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#C19A6B 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
    </section>
  );
}
