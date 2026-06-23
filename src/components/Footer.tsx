import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background pt-16 pb-8 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Info */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-6">
              <Image 
                src="/logo.jpg" 
                alt="PPH Plastering & Painting Logo" 
                width={40} 
                height={40} 
                className="rounded-sm object-cover"
              />
              <span className="font-bold text-xl tracking-tight text-white">
                PPH<span className="text-accent font-light"> Plastering & Painting</span>
              </span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed max-w-md mb-6">
              Professional plastering and painting services to transform and improve your home. The trusted choice for flawless, all-in-one home transformations in Kingston upon Hull.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-white/40 hover:text-white transition-colors" aria-label="Facebook">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="#" className="text-white/40 hover:text-white transition-colors" aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="text-white/60 hover:text-white text-sm transition-colors">Home</Link></li>
              <li><Link href="#services" className="text-white/60 hover:text-white text-sm transition-colors">Our Services</Link></li>
              <li><Link href="#reviews" className="text-white/60 hover:text-white text-sm transition-colors">Testimonials</Link></li>
              <li><Link href="#contact" className="text-white/60 hover:text-white text-sm transition-colors">Get a Quote</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-bold mb-6">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-white/60 hover:text-white text-sm transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-white/60 hover:text-white text-sm transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-white/60 hover:text-white text-sm transition-colors">Cookie Policy</a></li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/5 text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-xs">
            &copy; {currentYear} PPH Plastering & Painting. All rights reserved.
          </p>
          <p className="text-white/40 text-xs flex items-center gap-1">
            Designed for Kingston upon Hull & East Riding.
          </p>
        </div>
      </div>
    </footer>
  );
}
