"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Sarah M.",
      location: "Beverley",
      text: "Absolutely thrilled with the work. They skimmed our entire living room and painted it flawlessly. So much easier than dealing with two different tradesmen!",
    },
    {
      name: "James T.",
      location: "Cottingham",
      text: "Professional, clean, and incredibly detailed. The plastering was smooth as glass, and the paint finish is perfect. Highly recommend PPH.",
    },
    {
      name: "Emma W.",
      location: "Hessle",
      text: "PPH transformed our hallway and stairs. Very respectful of our property, cleaned up every day, and the final result exceeded our expectations.",
    }
  ];

  return (
    <section id="reviews" className="py-24 bg-background relative">
      {/* Decorative background element */}
      <div className="absolute top-1/2 left-0 w-1/3 h-1/2 bg-white/5 blur-3xl rounded-full -translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col md:flex-row gap-12 items-center mb-16">
          <div className="md:w-1/3">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 rounded-3xl border border-white/10 text-center"
            >
              <h2 className="text-5xl font-extrabold text-white mb-2">100%</h2>
              <p className="text-xl text-accent font-medium mb-6">Recommendation Rate</p>
              
              <div className="flex justify-center text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={28} fill="currentColor" />
                ))}
              </div>
              
              <p className="text-white/70 text-sm">Based on 51 authentic customer reviews from Hull & East Riding.</p>
            </motion.div>
          </div>

          <div className="md:w-2/3">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-white mb-6"
            >
              Don't just take our word for it.
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-accent max-w-xl"
            >
              We've built our reputation on trust, quality, and an unwavering commitment to making our clients' homes beautiful.
            </motion.p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-secondary/50 p-8 rounded-2xl border border-white/5 relative"
            >
              <Quote className="absolute top-6 right-6 text-white/10" size={48} />
              
              <div className="flex text-yellow-400 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              
              <p className="text-accent mb-8 relative z-10 leading-relaxed italic">
                "{testimonial.text}"
              </p>
              
              <div>
                <p className="text-white font-bold">{testimonial.name}</p>
                <p className="text-white/50 text-sm">{testimonial.location}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
