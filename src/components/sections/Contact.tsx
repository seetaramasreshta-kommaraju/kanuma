"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";

export function Contact() {
  return (
    <section className="py-24 bg-[#F5F0E6]" id="contact">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <span className="text-[#C19A6B] font-telugu text-2xl mb-2 block">సంప్రదించండి</span>
          <h2 className="font-heading text-4xl md:text-5xl text-[#2D231F] mb-4">Contact Us</h2>
          <div className="w-16 h-[2px] bg-[#C19A6B] mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-[#EAD8C0] p-4 md:p-8 border border-[#C19A6B]/20 shadow-sm">
          {/* Info */}
          <div className="space-y-12 p-4 md:p-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-start space-x-6"
            >
              <div className="w-12 h-12 bg-[#4A3628] rounded-full flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-[#C19A6B]" />
              </div>
              <div>
                <h3 className="font-heading text-2xl text-[#2D231F] mb-3">Location</h3>
                <p className="text-[#2D231F]/80 leading-relaxed font-light">
                  Kanuma Fine Dine Restaurant<br />
                  D.No.60-8-1, 5th Line,<br />
                  Kedareswarapeta, Siddhartha Nagar,<br />
                  Vijayawada, Andhra Pradesh 520010
                </p>
                <a 
                  href="https://maps.google.com/?q=Kanuma+Fine+Dine+Restaurant+Vijayawada" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 mt-4 text-[#C19A6B] hover:text-[#4A3628] transition-colors font-medium text-sm uppercase tracking-widest"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Get Directions</span>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex items-start space-x-6"
            >
              <div className="w-12 h-12 bg-[#4A3628] rounded-full flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-[#C19A6B]" />
              </div>
              <div>
                <h3 className="font-heading text-2xl text-[#2D231F] mb-3">Reservations</h3>
                <p className="text-[#2D231F]/80 font-light mb-2">+91 94679 39999</p>
                <p className="text-[#2D231F]/60 text-sm italic">Call us for parties larger than 8 guests.</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-start space-x-6"
            >
              <div className="w-12 h-12 bg-[#4A3628] rounded-full flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-[#C19A6B]" />
              </div>
              <div>
                <h3 className="font-heading text-2xl text-[#2D231F] mb-3">Opening Hours</h3>
                <div className="space-y-2 text-[#2D231F]/80 font-light">
                  <div className="flex justify-between w-48">
                    <span>Lunch</span>
                    <span>12:00 PM - 3:30 PM</span>
                  </div>
                  <div className="flex justify-between w-48">
                    <span>Dinner</span>
                    <span>7:00 PM - 11:00 PM</span>
                  </div>
                  <p className="text-[#C19A6B] text-sm mt-2">Open all 7 days of the week</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Map Embed Placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full h-[400px] lg:h-auto bg-[#4A3628] relative"
          >
            {/* Real google maps iframe should go here. Using a styled placeholder for now */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-[#F5F0E6] p-8 text-center border border-[#C19A6B]/30 m-4">
              <MapPin className="w-12 h-12 text-[#C19A6B] mb-4 opacity-50" />
              <p className="font-heading text-xl mb-2">Google Maps Integration</p>
              <p className="text-sm opacity-60 font-light max-w-xs">Map showing Kanuma Fine Dine Restaurant, Siddhartha Nagar, Vijayawada.</p>
              {/* Note: Replace this placeholder with an actual iframe from Google Maps */}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
