"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const dishes = [
  {
    name: "Butta Biryani",
    desc: "A legendary house specialty, rich in flavor and tradition.",
    price: "₹850",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=2010"
  },
  {
    name: "Kobbari Palu Kattu",
    desc: "A delicate, comforting dish crafted with fresh coconut milk.",
    price: "₹650",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=2080"
  },
  {
    name: "Dragon Paneer",
    desc: "A perfect blend of fiery spices and premium paneer.",
    price: "₹550",
    image: "https://images.unsplash.com/photo-1628294895950-9805252327bc?q=80&w=2070"
  },
  {
    name: "Rabdi Gulab Jamun",
    desc: "Classic sweet delicacy resting in rich, creamy rabdi.",
    price: "₹350",
    image: "https://images.unsplash.com/photo-1589114470125-67c4cb03ebf1?q=80&w=2070"
  }
];

export function SignatureDishes() {
  return (
    <section className="py-24 bg-[#F5F0E6]">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div>
            <span className="text-[#C19A6B] font-telugu text-2xl mb-2 block">ప్రత్యేకతలు</span>
            <h2 className="font-heading text-4xl md:text-5xl text-[#2D231F]">Signature Dishes</h2>
          </div>
          <div className="w-16 h-[2px] bg-[#C19A6B] md:hidden" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {dishes.map((dish, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group flex flex-col sm:flex-row bg-[#EAD8C0] overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-[#C19A6B]/20"
            >
              <div className="sm:w-2/5 h-64 sm:h-auto relative overflow-hidden">
                <Image 
                  src={dish.image} 
                  alt={dish.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="sm:w-3/5 p-8 flex flex-col justify-center">
                <div className="flex justify-between items-start mb-4 gap-4">
                  <h3 className="font-heading text-2xl text-[#2D231F]">{dish.name}</h3>
                  <span className="text-[#C19A6B] font-medium whitespace-nowrap">{dish.price}</span>
                </div>
                <p className="text-[#2D231F]/70 text-sm leading-relaxed">{dish.desc}</p>
                <div className="mt-6 pt-6 border-t border-[#C19A6B]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
                  <button className="text-[#C19A6B] text-sm uppercase tracking-widest font-semibold hover:text-[#4A3628] transition-colors">
                    Order Now
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
