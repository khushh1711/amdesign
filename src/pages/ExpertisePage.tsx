import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom"; 
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const expertiseData = [
  {
    id: "01",
    title: "Architectural Design",
    description: "From concept to precise execution, our structural philosophy is rooted in material honesty and spatial tension. We engineer bespoke spaces that respond fiercely to their topography, utilizing light and shadow as fundamental building blocks.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2940&auto=format&fit=crop",
    hasLink: false
  },
  {
    id: "02",
    title: "Interior Architecture",
    description: "The interior is the soul of the structure. We design from the inside out, meticulously detailing every surface, junction, and finish to ensure the tactile experience of the space matches the imposing presence of its exterior. We do not decorate; we carve space.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2906&auto=format&fit=crop",
    hasLink: false
  },
  {
    id: "03",
    title: "Landscape Design",
    description: "A structure must not simply sit upon the land; it must converse with it. Our landscape design philosophy blurs the boundary between the built environment and the natural world, curating flora, water, and terrain to create cohesive sanctuaries.",
    // Highly stable landscape architecture image
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2940&auto=format&fit=crop", 
    hasLink: false
  },
  {
    id: "04",
    title: "Civil & Structural Execution",
    description: "True architectural vision cannot exist without uncompromising execution. Our Civil and Project Management Consultancy (PMC) division ensures that the structural framework of every project is built with mathematical precision and total material control.",
    // Highly stable structural/civil image
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2940&auto=format&fit=crop", 
    hasLink: true,
    linkTo: "/projects/civil-pmc",
    linkLabel: "View Civil Portfolio"
  }
];

const ExpertisePage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-studio-white selection:bg-studio-black selection:text-studio-white">
      <Navbar forceSolid={true} />

      <main className="pt-32 md:pt-48">
        
        {/* PURE TYPOGRAPHIC HERO */}
        <header className="w-full px-8 md:px-16 mb-24 md:mb-40">
          <div className="max-w-[1440px] mx-auto">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="text-[10px] tracking-[0.3em] uppercase text-studio-gray-dark mb-8 md:mb-12"
            >
              Our Disciplines
            </motion.p>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl md:text-7xl lg:text-[7.5rem] font-light tracking-tighter leading-[0.9] text-studio-black max-w-[1200px]"
            >
              Mastering the tension between form, material, and human experience.
            </motion.h1>
          </div>
        </header>

        {/* THE EXPERTISE LEDGER */}
        <section className="w-full px-8 md:px-16 border-t border-studio-black/10">
          <div className="max-w-[1440px] mx-auto">
            {expertiseData.map((item, index) => (
              <div 
                key={item.id} 
                className={`grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-start py-16 md:py-32 ${index !== 0 ? 'border-t border-studio-black/10' : ''}`}
              >
                {/* Left Column: Massive Number */}
                <div className="md:col-span-2 md:sticky top-32 hidden md:block">
                  <motion.span 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1 }}
                    className="text-6xl md:text-8xl font-light tracking-tighter text-studio-gray-light"
                  >
                    {item.id}
                  </motion.span>
                </div>

                {/* Middle Column: The Manifesto Text */}
                <div className="md:col-span-5 flex flex-col h-full justify-center">
                  <span className="md:hidden text-4xl font-light text-studio-gray-light mb-4">{item.id}</span>
                  
                  <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="text-3xl md:text-5xl font-light leading-[1.1] tracking-tight-heading text-studio-black mb-8 md:mb-12 max-w-[400px]"
                  >
                    {item.title}
                  </motion.h2>
                  <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className={`text-sm md:text-base font-light leading-[2.2] text-studio-gray-dark max-w-[400px] ${item.hasLink ? 'mb-12' : ''}`}
                  >
                    {item.description}
                  </motion.p>

                  {/* ONLY RENDER LINK IF hasLink IS TRUE (Only for Civil) */}
                  {item.hasLink && item.linkTo && item.linkLabel && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 1, delay: 0.3 }}
                    >
                      <Link 
                        to={item.linkTo} 
                        className="group flex items-center space-x-4 w-fit pb-2 border-b border-studio-black/20 hover:border-studio-black transition-colors duration-400"
                      >
                        <span className="text-[9px] tracking-[0.3em] uppercase text-studio-black font-medium">{item.linkLabel}</span>
                        <span className="transform transition-transform duration-400 group-hover:translate-x-2">→</span>
                      </Link>
                    </motion.div>
                  )}
                </div>

                {/* Right Column: The Visual Proof */}
                <div className="md:col-span-5 mt-8 md:mt-0">
                  <motion.div 
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full aspect-[4/5] overflow-hidden bg-studio-gray-light"
                  >
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover transition-transform duration-1200 hover:scale-105 ease-cinema"
                    />
                  </motion.div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* THE METHODOLOGY */}
        <section className="w-full py-24 md:py-40 px-8 md:px-16 bg-studio-black text-studio-white mt-24">
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-16 items-start">
            <div className="md:col-span-4">
              <h2 className="text-[10px] tracking-editorial uppercase text-studio-white/40 sticky top-32">
                Our Methodology
              </h2>
            </div>
            
            <div className="md:col-span-7 flex flex-col space-y-24">
              <MethodologyItem 
                phase="Phase I" 
                title="Deep Discovery" 
                description="We do not start with sketches; we start with forensics. We analyze the site's topography, context, and light patterns to understand what the land demands before we impose a structure upon it."
              />
              <MethodologyItem 
                phase="Phase II" 
                title="Iterative Design" 
                description="A relentless pursuit of proportion. We build physical models and hyper-realistic digital twins to test spatial tension, acoustic behavior, and material interactions until the concept is unshakeable."
              />
              <MethodologyItem 
                phase="Phase III" 
                title="PMC & Absolute Execution" 
                description="The transition from paper to reality requires obsession. Through rigorous Project Management & Consultancy (PMC), we oversee every concrete pour and material finish, ensuring the craftsmanship matches the uncompromising vision of the original blueprint."
              />
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
};

// Sub-component for the Methodology section
const MethodologyItem = ({ phase, title, description }: { phase: string, title: string, description: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
    className="flex flex-col"
  >
    <span className="text-[10px] tracking-[0.2em] uppercase text-studio-white/40 mb-4">{phase}</span>
    <h3 className="text-3xl md:text-5xl font-light tracking-tight-heading mb-6">{title}</h3>
    <p className="text-sm md:text-base font-light leading-[2.2] text-studio-white/60 max-w-[500px]">
      {description}
    </p>
  </motion.div>
);

export default ExpertisePage;