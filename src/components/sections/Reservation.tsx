"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, Users, Phone, User, MessageSquare } from "lucide-react";

export function Reservation() {
  return (
    <section className="py-24 bg-[#4A3628] relative overflow-hidden" id="reservations">
      <div className="container mx-auto px-4 max-w-5xl relative z-10">
        <div className="text-center mb-16">
          <span className="text-[#C19A6B] font-telugu text-2xl mb-2 block">రిజర్వేషన్</span>
          <h2 className="font-heading text-4xl md:text-5xl text-[#F5F0E6] mb-4">Reserve Your Table</h2>
          <div className="w-16 h-[2px] bg-[#C19A6B] mx-auto mb-6" />
          <p className="text-[#EAD8C0]/80 font-light max-w-2xl mx-auto">
            Join us for an unforgettable culinary journey. For parties larger than 8, please contact the restaurant directly.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="bg-[#F5F0E6] p-8 md:p-12 rounded-sm shadow-2xl relative"
        >
          {/* Decorative Corner Ornaments */}
          <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-[#C19A6B] opacity-50" />
          <div className="absolute top-4 right-4 w-8 h-8 border-t border-r border-[#C19A6B] opacity-50" />
          <div className="absolute bottom-4 left-4 w-8 h-8 border-b border-l border-[#C19A6B] opacity-50" />
          <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-[#C19A6B] opacity-50" />

          <form className="grid grid-cols-1 md:grid-cols-2 gap-8" onSubmit={(e) => e.preventDefault()}>
            
            <div className="space-y-2 group">
              <label className="text-sm font-medium text-[#4A3628] flex items-center gap-2">
                <User className="w-4 h-4 text-[#C19A6B]" /> Full Name
              </label>
              <input 
                type="text" 
                placeholder="John Doe"
                className="w-full bg-transparent border-b border-[#4A3628]/20 py-3 focus:outline-none focus:border-[#C19A6B] transition-colors text-[#2D231F] placeholder:text-[#2D231F]/30"
              />
            </div>

            <div className="space-y-2 group">
              <label className="text-sm font-medium text-[#4A3628] flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#C19A6B]" /> Phone Number
              </label>
              <input 
                type="tel" 
                placeholder="+91 98765 43210"
                className="w-full bg-transparent border-b border-[#4A3628]/20 py-3 focus:outline-none focus:border-[#C19A6B] transition-colors text-[#2D231F] placeholder:text-[#2D231F]/30"
              />
            </div>

            <div className="space-y-2 group">
              <label className="text-sm font-medium text-[#4A3628] flex items-center gap-2">
                <Users className="w-4 h-4 text-[#C19A6B]" /> Number of Guests
              </label>
              <select className="w-full bg-transparent border-b border-[#4A3628]/20 py-3 focus:outline-none focus:border-[#C19A6B] transition-colors text-[#2D231F] appearance-none">
                <option value="1">1 Person</option>
                <option value="2">2 People</option>
                <option value="3">3 People</option>
                <option value="4">4 People</option>
                <option value="5">5 People</option>
                <option value="6">6 People</option>
                <option value="7">7 People</option>
                <option value="8">8 People</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2 group">
                <label className="text-sm font-medium text-[#4A3628] flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#C19A6B]" /> Date
                </label>
                <input 
                  type="date" 
                  className="w-full bg-transparent border-b border-[#4A3628]/20 py-3 focus:outline-none focus:border-[#C19A6B] transition-colors text-[#2D231F]"
                />
              </div>
              <div className="space-y-2 group">
                <label className="text-sm font-medium text-[#4A3628] flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#C19A6B]" /> Time
                </label>
                <input 
                  type="time" 
                  className="w-full bg-transparent border-b border-[#4A3628]/20 py-3 focus:outline-none focus:border-[#C19A6B] transition-colors text-[#2D231F]"
                />
              </div>
            </div>

            <div className="md:col-span-2 space-y-2 group">
              <label className="text-sm font-medium text-[#4A3628] flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#C19A6B]" /> Special Requests
              </label>
              <textarea 
                rows={3}
                placeholder="Anniversary, Dietary Requirements, etc."
                className="w-full bg-transparent border-b border-[#4A3628]/20 py-3 focus:outline-none focus:border-[#C19A6B] transition-colors text-[#2D231F] placeholder:text-[#2D231F]/30 resize-none"
              ></textarea>
            </div>

            <div className="md:col-span-2 mt-4 text-center">
              <button 
                type="submit"
                className="px-12 py-4 bg-[#4A3628] text-[#F5F0E6] font-medium tracking-widest uppercase text-sm hover:bg-[#C19A6B] transition-colors duration-300 w-full md:w-auto"
              >
                Confirm Reservation
              </button>
            </div>

          </form>
        </motion.div>
      </div>

      {/* Decorative Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#EAD8C0 2px, transparent 2px)', backgroundSize: '30px 30px' }}></div>
    </section>
  );
}
