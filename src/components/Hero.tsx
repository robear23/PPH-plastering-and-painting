"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Star, ShieldCheck, ThumbsUp } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/55 z-10" />
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/plastering_hero.png')" }}
        />
        {/* Gradient fade at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent z-10" />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
              Professional Plastering & Painting Services to Transform Your Home.
            </h1>
            <p className="text-lg md:text-xl text-accent mb-10 leading-relaxed max-w-2xl">
              The trusted choice for flawless, all-in-one home transformations in Kingston upon Hull and the East Riding of Yorkshire.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-16">
              <Link
                href="#contact"
                className="bg-white text-primary px-8 py-4 rounded-full text-center font-bold text-lg hover:bg-accent transition-colors shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]"
              >
                Get a Free Quote Today
              </Link>
              <Link
                href="#services"
                className="bg-transparent border border-white/30 text-white px-8 py-4 rounded-full text-center font-bold text-lg hover:bg-white/10 transition-colors backdrop-blur-sm"
              >
                View Our Work
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Social Proof Banner positioned below the fold / bottom of hero */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="absolute bottom-10 left-0 right-0 z-30 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        <div className="glass-card rounded-2xl p-4 md:p-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="bg-white/10 p-3 rounded-full">
              <Star className="text-yellow-400" fill="currentColor" size={24} />
            </div>
            <div>
              <p className="text-white font-bold text-lg">Highly Rated Local Business</p>
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
            </div>
          </div>

          <div className="hidden md:block w-px h-12 bg-white/10"></div>

          <div className="flex items-center gap-3">
            <div className="bg-white/10 p-3 rounded-full">
              <ThumbsUp className="text-blue-400" size={24} />
            </div>
            <div>
              <p className="text-white font-bold text-lg">1,000+ Followers</p>
              <p className="text-accent text-sm">Active Local Community</p>
            </div>
          </div>

          <div className="hidden md:block w-px h-12 bg-white/10"></div>

          <div className="flex items-center gap-3">
            <div className="bg-white/10 p-3 rounded-full">
              <ShieldCheck className="text-green-400" size={24} />
            </div>
            <div>
              <p className="text-white font-bold text-lg">100% Recommendation</p>
              <p className="text-accent text-sm">Based on 51 Reviews</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
