"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Vikram Reddy",
    date: "2 weeks ago",
    text: "An absolutely stunning experience! The heritage architecture makes you feel like you're dining in a palace, and the Butta Biryani was the best I've had in Vijayawada.",
  },
  {
    name: "Priya Sharma",
    date: "1 month ago",
    text: "The perfect blend of tradition and luxury. We celebrated our anniversary here and the hospitality was unmatched. The Kobbari Palu Kattu is a must-try.",
  },
  {
    name: "Rahul Krishna",
    date: "3 months ago",
    text: "From the moment you walk through those grand wooden doors, you know you're in for something special. Authentic Andhra flavors presented with fine dining elegance.",
  }
];

export function Reviews() {
  return (
    <section className="py-24 bg-[#EAD8C0]" id="reviews">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center gap-16">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/3 text-center md:text-left"
          >
            <span className="text-[#C19A6B] font-telugu text-2xl mb-2 block">సమీక్షలు</span>
            <h2 className="font-heading text-4xl md:text-5xl text-[#2D231F] mb-6">Guest Experiences</h2>
            
            <div className="flex flex-col items-center md:items-start bg-[#F5F0E6] p-8 border border-[#C19A6B]/20 rounded-sm">
              <div className="text-6xl font-heading text-[#4A3628] mb-2">4.3</div>
              <div className="flex text-[#C19A6B] mb-2">
                {[1, 2, 3, 4].map(i => <Star key={i} className="w-6 h-6 fill-current" />)}
                <Star className="w-6 h-6 fill-current opacity-50" />
              </div>
              <p className="text-[#2D231F]/70 font-medium">Based on 950+ Google Reviews</p>
              
              <a href="#" className="mt-8 px-6 py-2 border border-[#4A3628] text-[#4A3628] hover:bg-[#4A3628] hover:text-[#F5F0E6] transition-colors inline-block font-medium">
                Leave a Review
              </a>
            </div>
          </motion.div>

          <div className="w-full md:w-2/3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {reviews.map((review, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`bg-[#F5F0E6] p-8 border border-[#C19A6B]/10 hover:shadow-lg transition-shadow duration-300 relative ${index === 2 ? 'md:col-span-2 md:w-1/2 md:mx-auto' : ''}`}
                >
                  <Quote className="absolute top-6 right-6 w-12 h-12 text-[#C19A6B] opacity-20" />
                  <div className="flex text-[#C19A6B] mb-4">
                    {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="text-[#2D231F]/80 leading-relaxed mb-6 font-light italic">
                    &quot;{review.text}&quot;
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-lg text-[#4A3628]">{review.name}</span>
                    <span className="text-xs text-[#2D231F]/50 uppercase tracking-wider">{review.date}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
