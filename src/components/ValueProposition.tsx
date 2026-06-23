"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Paintbrush, Hammer } from "lucide-react";

export default function ValueProposition() {
  const benefits = [
    {
      title: "One Contract, Zero Headache",
      description: "Eliminate the stress of coordinating multiple tradespeople. We handle both the messy plastering and the clean finish painting.",
    },
    {
      title: "Seamless Transition",
      description: "Because we do both, we ensure the plastering is perfectly prepped and completely dry before the first coat of paint is applied.",
    },
    {
      title: "Guaranteed Quality",
      description: "From bare brick to the final decorative finish, every step meets our flawless standards.",
    },
  ];

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-secondary/30 blur-3xl rounded-full -translate-y-1/2 translate-x-1/3 opacity-50 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              The Dual-Trade <span className="text-accent/80">Advantage</span>
            </h2>
            <p className="text-lg text-accent mb-8 leading-relaxed">
              Why hire a plasterer and a painter separately? At PPH, we offer the ultimate <strong>all-in-one convenience</strong>. We take your project from rough walls to a showroom-quality finish under one single roof.
            </p>

            <ul className="space-y-6">
              {benefits.map((benefit, index) => (
                <motion.li 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + (index * 0.1), duration: 0.5 }}
                  className="flex items-start gap-4"
                >
                  <div className="mt-1 flex-shrink-0">
                    <CheckCircle2 className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">{benefit.title}</h3>
                    <p className="text-accent">{benefit.description}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="glass-card rounded-3xl p-8 border border-white/10 relative overflow-hidden group">
              {/* Abstract graphic representing plastering to painting */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="flex flex-col space-y-8 relative z-10">
                <div className="bg-secondary p-6 rounded-2xl flex items-center gap-6 transform transition-transform group-hover:-translate-y-1">
                  <div className="bg-white/10 p-4 rounded-xl">
                    <Hammer className="text-white" size={32} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-xl mb-2">1. Flawless Plastering</h4>
                    <p className="text-accent text-sm">Perfectly smooth, skimmed, and prepped walls ready for decoration.</p>
                  </div>
                </div>

                <div className="flex justify-center -my-6 relative z-20">
                  <div className="h-12 w-px bg-white/20"></div>
                </div>

                <div className="bg-white/5 p-6 rounded-2xl flex items-center gap-6 transform transition-transform group-hover:translate-y-1 border border-white/10">
                  <div className="bg-white text-primary p-4 rounded-xl">
                    <Paintbrush size={32} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-xl mb-2">2. Premium Painting</h4>
                    <p className="text-accent text-sm">Expert application of high-quality paints for a durable, beautiful finish.</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
