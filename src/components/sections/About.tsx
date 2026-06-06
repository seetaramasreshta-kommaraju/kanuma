"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export function About() {
  return (
    <section className="py-24 bg-[#F5F0E6]" id="about">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative h-[500px] md:h-[600px]"
          >
            {/* Main Image */}
            <div className="absolute inset-0 md:inset-8 z-10">
              <Image 
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1974" // Placeholder
                alt="Kanuma Heritage Interior"
                fill
                className="object-cover rounded-sm shadow-xl"
              />
            </div>
            {/* Offset Background Accent */}
            <div className="hidden md:block absolute top-0 left-0 w-3/4 h-full bg-[#EAD8C0] z-0" />
            <div className="hidden md:block absolute bottom-0 right-0 w-1/2 h-2/3 border-2 border-[#C19A6B] z-20 translate-x-4 translate-y-4" />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-1/2"
          >
            <span className="text-[#C19A6B] font-telugu text-2xl mb-2 block">మా గురించి</span>
            <h2 className="font-heading text-4xl md:text-5xl text-[#2D231F] mb-6">Our Story</h2>
            
            <div className="space-y-6 text-[#2D231F]/80 text-lg font-light leading-relaxed mb-8">
              <p>
                Kanuma represents a journey back to our roots, a celebration of South Indian culinary heritage reimagined for the modern connoisseur. Our name, inspired by the traditional harvest festival, embodies the spirit of abundance, joy, and community gathering.
              </p>
              <p>
                Every recipe at Kanuma is a guarded family secret, passed down through generations. We source only the most premium ingredients, combining them with authentic cooking techniques to preserve the integrity of our cultural flavors.
              </p>
              <p>
                Beyond the food, Kanuma is an experience. Our warm sandstone walls, rich dark wood accents, and heritage-inspired architecture create a luxury fine dining atmosphere where every guest is treated with deep-rooted traditional hospitality.
              </p>
            </div>

            <Link 
              href="#gallery" 
              className="inline-flex items-center space-x-2 text-[#4A3628] font-medium hover:text-[#C19A6B] transition-colors pb-1 border-b border-[#4A3628] hover:border-[#C19A6B]"
            >
              <span>Explore Our Spaces</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </Link>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
