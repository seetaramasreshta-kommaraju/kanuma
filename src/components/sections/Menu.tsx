"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const categories = [
  "Starters",
  "South Indian Specials",
  "Vegetarian Delicacies",
  "Biryanis",
  "Curries",
  "Desserts",
  "Beverages"
];

const menuData: Record<string, { name: string; price: string; desc?: string; veg?: boolean }[]> = {
  "Starters": [
    { name: "Crispy Chilli Corn", price: "₹350", desc: "Golden fried sweet corn tossed with bell peppers and fiery spices.", veg: true },
    { name: "Kodi Vepudu", price: "₹450", desc: "Traditional Andhra style dry chicken roast with curry leaves.", veg: false },
    { name: "Guntur Paneer Tikka", price: "₹400", desc: "Cottage cheese marinated in fiery Guntur chili paste, charred in tandoor.", veg: true },
    { name: "Apollo Fish", price: "₹550", desc: "Hyderabadi style spicy batter-fried fish fillets tossed in yogurt sauce.", veg: false },
  ],
  "South Indian Specials": [
    { name: "Kobbari Palu Kattu", price: "₹650", desc: "A delicate, comforting dish crafted with fresh coconut milk.", veg: true },
    { name: "Gutti Vankaya Kura", price: "₹380", desc: "Stuffed baby eggplants cooked in a rich peanut and sesame gravy.", veg: true },
    { name: "Nellore Chepala Pulusu", price: "₹650", desc: "Tangy and spicy fish curry made with tamarind, a Nellore specialty.", veg: false },
  ],
  "Vegetarian Delicacies": [
    { name: "Dragon Paneer", price: "₹550", desc: "A perfect blend of fiery spices and premium paneer.", veg: true },
    { name: "Dal Makhani", price: "₹350", desc: "Slow-cooked black lentils finished with cream and butter.", veg: true },
    { name: "Malai Kofta", price: "₹420", desc: "Cottage cheese dumplings in a rich, creamy cashew gravy.", veg: true },
  ],
  "Biryanis": [
    { name: "Butta Biryani", price: "₹850", desc: "A legendary house specialty, rich in flavor and tradition.", veg: false },
    { name: "Veg Biryani Panduga", price: "₹450", desc: "A festive spread of aromatic basmati rice cooked with fresh vegetables and spices.", veg: true },
    { name: "Hyderabad Chicken Dum Biryani", price: "₹550", desc: "Classic fragrant biryani cooked on slow fire with tender chicken.", veg: false },
  ],
  "Curries": [
    { name: "Andhra Chicken Curry", price: "₹480", desc: "Spicy chicken curry made with roasted spices and coconut.", veg: false },
    { name: "Mutton Rogan Josh", price: "₹650", desc: "Tender lamb cooked in an aromatic Kashmiri red chili gravy.", veg: false },
    { name: "Paneer Butter Masala", price: "₹400", desc: "Rich and creamy tomato gravy with cottage cheese cubes.", veg: true },
  ],
  "Desserts": [
    { name: "Rabdi Gulab Jamun", price: "₹350", desc: "Classic sweet delicacy resting in rich, creamy rabdi.", veg: true },
    { name: "Khubani Ka Meetha", price: "₹280", desc: "Traditional Hyderabadi apricot dessert served with cream.", veg: true },
    { name: "Double Ka Meetha", price: "₹250", desc: "Bread pudding dessert of fried bread slices soaked in hot milk with spices.", veg: true },
  ],
  "Beverages": [
    { name: "Filter Coffee", price: "₹150", desc: "Authentic South Indian filter coffee.", veg: true },
    { name: "Mint Lime Cooler", price: "₹180", desc: "Refreshing mocktail with fresh mint and lime.", veg: true },
    { name: "Sweet Lassi", price: "₹160", desc: "Traditional churned yogurt drink.", veg: true },
  ]
};

export function Menu() {
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  return (
    <section className="py-24 bg-[#EAD8C0] relative overflow-hidden" id="menu">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-[#C19A6B] font-telugu text-2xl mb-2 block">మెనూ</span>
          <h2 className="font-heading text-4xl md:text-5xl text-[#2D231F] mb-4">Our Menu</h2>
          <div className="w-16 h-[2px] bg-[#C19A6B] mx-auto" />
        </div>

        <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto">
          {/* Sidebar Navigation */}
          <div className="lg:w-1/4">
            <div className="sticky top-32 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 space-x-6 lg:space-x-0 lg:space-y-4 no-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`text-left whitespace-nowrap lg:whitespace-normal font-heading text-xl transition-all duration-300 pb-2 lg:pb-0 border-b-2 lg:border-b-0 lg:border-l-2 lg:pl-6 ${
                    activeCategory === cat 
                      ? "text-[#C19A6B] border-[#C19A6B]" 
                      : "text-[#2D231F]/50 border-transparent hover:text-[#2D231F]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Menu Items */}
          <div className="lg:w-3/4 min-h-[500px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10"
              >
                {menuData[activeCategory]?.map((item, index) => (
                  <div key={index} className="group cursor-default">
                    <div className="flex justify-between items-baseline mb-2 border-b border-[#2D231F]/10 pb-2 group-hover:border-[#C19A6B] transition-colors">
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 border ${item.veg ? 'border-green-600' : 'border-red-600'} flex items-center justify-center p-0.5`}>
                          <div className={`w-full h-full rounded-full ${item.veg ? 'bg-green-600' : 'bg-red-600'}`} />
                        </div>
                        <h3 className="font-heading text-xl text-[#2D231F] group-hover:text-[#C19A6B] transition-colors">
                          {item.name}
                        </h3>
                      </div>
                      <span className="font-medium text-[#4A3628] pl-4">{item.price}</span>
                    </div>
                    {item.desc && (
                      <p className="text-sm text-[#2D231F]/70 leading-relaxed pl-5">
                        {item.desc}
                      </p>
                    )}
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute top-40 left-10 w-32 h-32 border border-[#C19A6B]/20 rounded-full pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-48 h-48 border border-[#C19A6B]/20 rounded-full pointer-events-none" />
    </section>
  );
}
