import React, { useEffect } from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// Mock data for the founders
const leadership = [
  {
    id: "01",
    name: "Alexander Vance",
    role: "Founding Partner & Principal Architect",
    bio: "With over two decades of global practice, Alexander's approach is defined by a rigorous reduction of form. He believes that true luxury is found in the invisible details—the way light grazes a concrete wall, or how a space dictates the acoustics of a footstep.",
    image: "https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=2940&auto=format&fit=crop" 
  },
  {
    id: "02",
    name: "Marcus Thorne",
    role: "Managing Partner & Head of Urbanism",
    bio: "Marcus bridges the gap between raw architectural theory and flawless execution. His obsession with material science and structural limits has allowed the studio to engineer spaces that feel impossibly light, yet deeply anchored to their environment.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2787&auto=format&fit=crop" 
  }
];

const AboutPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-studio-white selection:bg-studio-black selection:text-studio-white">
      <Navbar forceSolid={true} />

      <main className="pt-32 md:pt-48">
        
        {/* 1. THE ETHOS */}
        <header className="w-full px-8 md:px-16 mb-24 md:mb-40">
          <div className="max-w-[1440px] mx-auto">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="text-[10px] tracking-[0.3em] uppercase text-studio-gray-dark mb-8 md:mb-12"
            >
              The Practice
            </motion.p>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl md:text-7xl lg:text-[7.5rem] font-light tracking-tighter leading-[0.9] text-studio-black max-w-[1200px]"
            >
              Designing for permanence in a disposable world.
            </motion.h1>
          </div>
        </header>

        {/* 2. THE STUDIO PHILOSOPHY */}
        <section className="w-full px-8 md:px-16 mb-24 md:mb-40">
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
            <div className="md:col-span-4">
              <h2 className="text-[10px] tracking-editorial uppercase text-studio-gray-dark sticky top-32">
                Our Foundation
              </h2>
            </div>
            <div className="md:col-span-8 md:col-start-5">
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="text-2xl md:text-4xl font-light leading-[1.4] text-studio-black mb-12"
              >
                Founded in 2012, A&M Design Studio was established on a singular premise: architecture must elevate the human condition without shouting for attention.
              </motion.p>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="text-sm md:text-base font-light leading-[2.2] text-studio-gray-dark max-w-[600px]"
              >
                We do not follow trends. We rely on the fundamental truths of geometry, light, and mass. Operating from our studio in Ahmedabad, our multidisciplinary team of architects, engineers, and interior specialists treat every commission as an exercise in extreme precision and spatial restraint.
              </motion.p>
            </div>
          </div>
        </section>

        {/* 3. THE LEADERSHIP */}
        <section className="w-full px-8 md:px-16 py-24 md:py-40 bg-studio-gray-light/20">
          <div className="max-w-[1440px] mx-auto">
            <div className="mb-24">
              <h2 className="text-[10px] tracking-editorial uppercase text-studio-gray-dark">Leadership</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center mb-24 md:mb-40">
              <div className="md:col-span-5 md:col-start-2">
                <motion.div 
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full aspect-[3/4] overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000"
                >
                  <img src={leadership[0].image} alt={leadership[0].name} className="w-full h-full object-cover" />
                </motion.div>
              </div>
              <div className="md:col-span-5 md:col-start-8 flex flex-col justify-center">
                <h3 className="text-4xl md:text-5xl font-light tracking-tight-heading mb-2">{leadership[0].name}</h3>
                <p className="text-[10px] tracking-editorial uppercase text-studio-gray-dark mb-8">{leadership[0].role}</p>
                <p className="text-sm md:text-base font-light leading-[2.2] text-studio-black max-w-[400px]">
                  {leadership[0].bio}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">
              <div className="md:col-span-5 md:col-start-2 order-2 md:order-1 flex flex-col justify-center md:text-right md:items-end mt-8 md:mt-0">
                <h3 className="text-4xl md:text-5xl font-light tracking-tight-heading mb-2">{leadership[1].name}</h3>
                <p className="text-[10px] tracking-editorial uppercase text-studio-gray-dark mb-8">{leadership[1].role}</p>
                <p className="text-sm md:text-base font-light leading-[2.2] text-studio-black max-w-[400px]">
                  {leadership[1].bio}
                </p>
              </div>
              <div className="md:col-span-5 md:col-start-8 order-1 md:order-2">
                <motion.div 
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full aspect-[3/4] overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000"
                >
                  <img src={leadership[1].image} alt={leadership[1].name} className="w-full h-full object-cover" />
                </motion.div>
              </div>
            </div>

          </div>
        </section>

        {/* 4. THE STUDIO LEDGER - Now a perfect 3-column grid */}
        <section className="w-full py-24 md:py-40 px-8 md:px-16 border-b border-studio-black/10">
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-16">
            <LedgerStat label="Founded" value="2012" />
            <LedgerStat label="Executed Projects" value="140+" />
            {/* Update this 350k+ number to whatever their actual square footage is! */}
            <LedgerStat label="Sq. Ft. Developed" value="350k+" /> 
          </div>
        </section>

        {/* 5. THE PHYSICAL SPACE - Visibility Fixed */}
        <section className="w-full h-[60svh] md:h-[80svh] overflow-hidden relative">
          <motion.img 
            initial={{ scale: 1.05 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src="/logo/studio-1.jpg" 
            alt="The Studio"
            className="w-full h-full object-cover"
          />
          {/* Darkened the overlay from 20 to 40 for perfect contrast */}
          <div className="absolute inset-0 bg-studio-black/40" />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            {/* Removed the opacity slash and added font-medium to make it pop */}
            <span className="text-studio-white font-medium text-[10px] tracking-[0.4em] uppercase mb-4">
              Ahmedabad, India
            </span>
            <h2 className="text-studio-white text-4xl md:text-6xl font-light tracking-tight-heading">
              The Studio
            </h2>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
};

// Helper for the minimal stat grid
const LedgerStat = ({ label, value }: { label: string, value: string }) => (
  <div className="flex flex-col border-t border-studio-black/10 pt-6">
    <span className="text-[10px] tracking-editorial uppercase text-studio-gray-dark mb-4">
      {label}
    </span>
    <span className="text-5xl md:text-7xl font-light tracking-tighter text-studio-black">
      {value}
    </span>
  </div>
);

export default AboutPage;