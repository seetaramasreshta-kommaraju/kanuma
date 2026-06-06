"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const experiences = [
  {
    title: "Authentic Flavors",
    image: "https://images.unsplash.com/photo-1610192147363-d14d232537ce?q=80&w=2072", // Indian food
  },
  {
    title: "Elegant Interiors",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070", // Interior
  },
  {
    title: "Traditional Hospitality",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1974", // Waiter/Service
  },
  {
    title: "Immersive Ambience",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070", // Ambience
  },
];

export function SignatureExperience() {
  return (
    <section className="py-24 bg-[#EAD8C0]">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl text-[#2D231F] mb-4">Signature Experience</h2>
          <div className="w-16 h-[2px] bg-[#C19A6B] mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative h-80 group overflow-hidden cursor-pointer"
            >
              <Image 
                src={exp.image}
                alt={exp.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2D231F]/90 via-[#2D231F]/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
              
              <div className="absolute inset-0 flex items-end p-6">
                <h3 className="font-heading text-2xl text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  {exp.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
