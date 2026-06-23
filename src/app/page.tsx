import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ValueProposition from "@/components/ValueProposition";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-background overflow-hidden relative">
      <Navbar />
      <Hero />
      <ValueProposition />
      <Services />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
