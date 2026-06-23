"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Services() {
  const services = [
    {
      title: "Plastering Services",
      description: "From full room skimming for smooth, paint-ready walls to repairing damaged ceilings, we provide flawless plastering and dry lining solutions.",
      features: ["Full Room Skimming", "Plasterboarding & Dry Lining", "Ceiling & Wall Repairs"],
      image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1931&auto=format&fit=crop"
    },
    {
      title: "Painting & Decorating",
      description: "Transform your spaces with our premium painting services. We cover everything from interior domestic painting to exterior home refreshing.",
      features: ["Interior Domestic Painting", "Woodwork & Ceilings", "Exterior Home Painting"],
      image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?q=80&w=2031&auto=format&fit=crop"
    },
    {
      title: "Home Improvements",
      description: "Beyond paint and plaster, we offer general property maintenance, cosmetic upgrades, and essential bathroom or kitchen preparation work.",
      features: ["Property Maintenance", "Cosmetic Upgrades", "Kitchen/Bathroom Prep"],
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=1935&auto=format&fit=crop"
    }
  ];

  return (
    <section id="services" className="py-24 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-neutral-900 mb-4"
          >
            Our Core Services
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-neutral-600 max-w-2xl mx-auto text-lg"
          >
            Delivering exceptional craftsmanship across plastering, painting, and general home improvements in the Hull area.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="bg-white rounded-2xl overflow-hidden group border border-neutral-200/60 shadow-lg shadow-neutral-100/50 hover:shadow-xl hover:border-neutral-300 transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10" />
                <Image 
                  src={service.image} 
                  alt={service.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-neutral-900 mb-3">{service.title}</h3>
                <p className="text-neutral-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, fIndex) => (
                    <li key={fIndex} className="text-neutral-700 flex items-center text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-neutral-800 mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
