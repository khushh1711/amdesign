import React, { useEffect } from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const testimonials = [
  {
    id: "01",
    quote: "They do not just design homes; they sculpt light and silence. The residence they built for us in Malibu is less of a house and more of an inhabitable piece of art.",
    client: "Private Client",
    location: "Malibu, California"
  },
  {
    id: "02",
    quote: "A&M Design Studio brought an uncompromising level of rigor to our commercial headquarters. They challenged our preconceptions and delivered a space that redefined our corporate culture.",
    client: "Board of Directors, Nexus Tech",
    location: "London, UK"
  },
  {
    id: "03",
    quote: "Their obsession with material honesty is unmatched. Watching them reject three separate concrete pours until the texture was absolutely perfect told me everything I needed to know about their standard.",
    client: "Estate Developer",
    location: "New York, NY"
  }
];

const TestimonialsPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-studio-white selection:bg-studio-black selection:text-studio-white">
      <Navbar forceSolid={true} />

      <main className="pt-32 md:pt-48 pb-24 md:pb-40">
        
        {/* HERO */}
        <header className="w-full px-8 md:px-16 mb-24 md:mb-40">
          <div className="max-w-[1440px] mx-auto">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="text-[10px] tracking-[0.3em] uppercase text-studio-gray-dark mb-8 md:mb-12"
            >
              Client Dialogues
            </motion.p>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl md:text-7xl lg:text-[7.5rem] font-light tracking-tighter leading-[0.9] text-studio-black max-w-[1200px]"
            >
              The definitive measure of our work is the silence it commands.
            </motion.h1>
          </div>
        </header>

        {/* QUOTES LIST */}
        <section className="w-full px-8 md:px-16">
          <div className="max-w-[1440px] mx-auto border-t border-studio-black/10">
            {testimonials.map((item) => (
              <div 
                key={item.id} 
                className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 py-16 md:py-32 border-b border-studio-black/10"
              >
                {/* Number & Client Info (Left) */}
                <div className="md:col-span-4 flex flex-col justify-between">
                  <motion.span 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-[10px] tracking-editorial uppercase text-studio-black/40 mb-8 md:mb-0"
                  >
                    Dialogue {item.id}
                  </motion.span>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.2 }}
                  >
                    <p className="text-sm md:text-base font-light text-studio-black mb-1">{item.client}</p>
                    <p className="text-[10px] tracking-editorial uppercase text-studio-gray-dark">{item.location}</p>
                  </motion.div>
                </div>

                {/* The Massive Quote (Right) */}
                <div className="md:col-span-8">
                  <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="text-3xl md:text-5xl font-light leading-[1.3] text-studio-black tracking-tight-heading"
                  >
                    "{item.quote}"
                  </motion.p>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
};

export default TestimonialsPage;