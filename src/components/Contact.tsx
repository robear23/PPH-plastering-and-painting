"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-[#FAF9F6] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-neutral-900 mb-4"
          >
            Get a Free Quote
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-neutral-600 max-w-2xl mx-auto text-lg"
          >
            Ready to transform your home? Contact us today to discuss your project and receive a no-obligation quote.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 bg-primary rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
          
          {/* Contact Information */}
          <div className="lg:col-span-2 bg-white/5 p-10 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            
            <h3 className="text-2xl font-bold text-white mb-8">Contact Details</h3>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-full shrink-0">
                  <Phone className="text-white" size={24} />
                </div>
                <div>
                  <p className="text-white/60 text-sm mb-1">Call Us Directly</p>
                  <a href="tel:+447568573120" className="text-white font-semibold text-lg hover:text-accent transition-colors">
                    +44 7568 573120
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-full shrink-0">
                  <Mail className="text-white" size={24} />
                </div>
                <div>
                  <p className="text-white/60 text-sm mb-1">Email Address</p>
                  <a href="mailto:jchandley777@gmail.com" className="text-white font-semibold text-lg hover:text-accent transition-colors break-all">
                    jchandley777@gmail.com
                  </a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-full shrink-0">
                  <MapPin className="text-white" size={24} />
                </div>
                <div>
                  <p className="text-white/60 text-sm mb-1">Service Area</p>
                  <p className="text-white font-semibold text-lg">
                    Kingston upon Hull, Beverley, Cottingham, Hessle, Anlaby & surrounding areas.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3 p-10">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-white">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-transparent transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium text-white">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-transparent transition-all"
                    placeholder="07123 456789"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-white">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-transparent transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="service" className="text-sm font-medium text-white">Service Needed</label>
                <select 
                  id="service" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-transparent transition-all appearance-none"
                >
                  <option value="" className="text-black">Select a service...</option>
                  <option value="both" className="text-black">Plastering & Painting (Both)</option>
                  <option value="plastering" className="text-black">Plastering Only</option>
                  <option value="painting" className="text-black">Painting Only</option>
                  <option value="other" className="text-black">Other Home Improvements</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-white">Project Description</label>
                <textarea 
                  id="message" 
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-transparent transition-all resize-none"
                  placeholder="Tell us a bit about what you need done..."
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-white text-primary font-bold py-4 rounded-xl text-lg hover:bg-accent transition-colors shadow-lg shadow-white/10"
              >
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
