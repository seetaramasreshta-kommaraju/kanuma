"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";

// Using placeholders matching the requested themes
const images = [
  { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070", category: "Architecture" },
  { src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1974", category: "Interiors" },
  { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070", category: "Ambience" },
  { src: "https://images.unsplash.com/photo-1610192147363-d14d232537ce?q=80&w=2072", category: "Signature Dishes" },
  { src: "https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=2070", category: "Dining Experience" },
  { src: "https://images.unsplash.com/photo-1533777324565-a040eb52facd?q=80&w=2036", category: "Celebrations" },
  { src: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=2010", category: "Signature Dishes" },
  { src: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=2070", category: "Interiors" },
  { src: "https://images.unsplash.com/photo-1628294895950-9805252327bc?q=80&w=2070", category: "Signature Dishes" },
];

const categories = ["All", "Architecture", "Interiors", "Ambience", "Dining Experience", "Signature Dishes", "Celebrations"];

export function Gallery() {
  const [filter, setFilter] = useState("All");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredImages = filter === "All" ? images : images.filter(img => img.category === filter);

  return (
    <section className="py-24 bg-[#F5F0E6]" id="gallery">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <span className="text-[#C19A6B] font-telugu text-2xl mb-2 block">గ్యాలరీ</span>
          <h2 className="font-heading text-4xl md:text-5xl text-[#2D231F] mb-4">Our Spaces</h2>
          <div className="w-16 h-[2px] bg-[#C19A6B] mx-auto" />
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2 rounded-full text-sm tracking-wide transition-all duration-300 ${
                filter === category 
                  ? "bg-[#4A3628] text-white" 
                  : "bg-transparent text-[#4A3628] border border-[#4A3628]/20 hover:border-[#4A3628]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Masonry Grid (Approximation with Columns) */}
        <motion.div 
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          <AnimatePresence>
            {filteredImages.map((image, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={`${image.src}-${index}`}
                className="relative group cursor-pointer overflow-hidden rounded-sm break-inside-avoid"
                onClick={() => setSelectedImage(image.src)}
              >
                <div className="relative w-full h-auto aspect-[4/5]">
                  <Image 
                    src={image.src} 
                    alt={image.category} 
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-[#2D231F]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <ZoomIn className="w-10 h-10 text-white" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-12"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X size={32} />
            </button>
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative w-full max-w-6xl h-full max-h-[85vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image 
                src={selectedImage} 
                alt="Enlarged View" 
                fill
                className="object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
