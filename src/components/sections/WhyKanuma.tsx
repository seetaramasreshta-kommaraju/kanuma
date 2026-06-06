"use client";

import { motion } from "framer-motion";
import { Utensils, Home, Users, HeartHandshake } from "lucide-react";

const features = [
  {
    title: "Authentic Andhra Flavours",
    description: "Culinary masterpieces crafted from traditional recipes, bringing the true essence of South India to your plate.",
    icon: Utensils,
  },
  {
    title: "Heritage Inspired Interiors",
    description: "Immerse yourself in a luxurious setting that pays homage to timeless South Indian architecture and design.",
    icon: Home,
  },
  {
    title: "Family Dining Experience",
    description: "A warm, welcoming atmosphere perfect for creating unforgettable memories with your loved ones.",
    icon: Users,
  },
  {
    title: "Premium Hospitality",
    description: "Experience service that anticipates your needs, treating every guest with traditional respect and warmth.",
    icon: HeartHandshake,
  },
];

export function WhyKanuma() {
  return (
    <section className="py-24 bg-[#EAD8C0] relative overflow-hidden" id="experience">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-[#C19A6B] font-telugu text-2xl mb-2 block">అనుభవం</span>
          <h2 className="font-heading text-4xl md:text-5xl text-[#2D231F] mb-4">Why Kanuma</h2>
          <div className="w-16 h-[2px] bg-[#C19A6B] mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-[#F5F0E6] p-8 group hover:-translate-y-2 transition-all duration-300 shadow-sm hover:shadow-xl border border-[#C19A6B]/10"
            >
              <div className="w-14 h-14 bg-[#4A3628] rounded-full flex items-center justify-center mb-6 group-hover:bg-[#C19A6B] transition-colors duration-300">
                <feature.icon className="w-6 h-6 text-[#F5F0E6] group-hover:text-[#2D231F] transition-colors" />
              </div>
              <h3 className="font-heading text-2xl text-[#2D231F] mb-4">{feature.title}</h3>
              <p className="text-[#2D231F]/80 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Subtle background pattern */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#C19A6B] rounded-full blur-[100px] opacity-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#4A3628] rounded-full blur-[120px] opacity-5 pointer-events-none" />
    </section>
  );
}
