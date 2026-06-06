"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const InstaIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const instagramPosts = [
  "https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=2070",
  "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=2010",
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070",
  "https://images.unsplash.com/photo-1589114470125-67c4cb03ebf1?q=80&w=2070",
  "https://images.unsplash.com/photo-1610192147363-d14d232537ce?q=80&w=2072",
  "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1974",
];

export function Instagram() {
  return (
    <section className="py-24 bg-[#EAD8C0]">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col items-center text-center mb-16">
          <InstaIcon className="w-10 h-10 text-[#C19A6B] mb-4" />
          <h2 className="font-heading text-4xl md:text-5xl text-[#2D231F] mb-4">Follow Our Journey</h2>
          <Link 
            href="https://instagram.com/kanuma_finedine" 
            target="_blank"
            className="text-[#4A3628] font-medium tracking-wide hover:text-[#C19A6B] transition-colors pb-1 border-b border-[#4A3628] hover:border-[#C19A6B]"
          >
            @kanuma_finedine
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 md:gap-4">
          {instagramPosts.map((post, index) => (
            <motion.a
              key={index}
              href="https://instagram.com/kanuma_finedine"
              target="_blank"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative aspect-square group overflow-hidden bg-[#4A3628]"
            >
              <Image 
                src={post} 
                alt={`Instagram post ${index + 1}`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <InstaIcon className="w-8 h-8 text-white" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
