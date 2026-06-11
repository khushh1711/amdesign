import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const civilProjects = [
  {
    id: "civ-01",
    displayNumber: "01",
    title: "The Concrete Monolith",
    scope: "Structural Execution & Full PMC",
    scale: "12,400 SQ FT",
    image: "https://images.unsplash.com/photo-1508450859948-4e04fabaa4ea?q=80&w=2939&auto=format&fit=crop"
  },
  {
    id: "civ-02",
    displayNumber: "02",
    title: "Canyon Edge Foundation",
    scope: "Site Engineering & Civil Execution",
    scale: "8,200 SQ FT",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2940&auto=format&fit=crop"
  },
  {
    id: "civ-03",
    displayNumber: "03",
    title: "Urban Commercial Core",
    scope: "End-to-End PMC",
    scale: "45,000 SQ FT",
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2787&auto=format&fit=crop"
  }
];

const CivilPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-studio-white selection:bg-studio-black selection:text-studio-white">
      <Navbar forceSolid={true} />

      <main className="pt-32 md:pt-48">
        
        <header className="w-full px-8 md:px-16 mb-24 md:mb-40">
          <div className="max-w-[1440px] mx-auto">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="text-[10px] tracking-[0.3em] font-medium uppercase text-studio-gray-dark mb-8 md:mb-12"
            >
              Civil & Structural Execution Division
            </motion.p>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl md:text-7xl lg:text-[7.5rem] font-light tracking-tighter leading-[0.9] text-studio-black max-w-[1200px]"
            >
              Absolute execution.
            </motion.h1>
          </div>
        </header>

        <section className="w-full py-24 md:py-32 px-8 md:px-16 bg-studio-black text-studio-white">
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-16">
            <div className="md:col-span-5">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="text-3xl md:text-5xl font-light tracking-tight-heading leading-[1.2]"
              >
                Project management is not administration. It is the ruthless defense of the design.
              </motion.h2>
            </div>
            <div className="md:col-span-5 md:col-start-8 flex flex-col space-y-8 justify-end">
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2 }}
                className="text-sm md:text-base font-light leading-[2.2] text-studio-white/70"
              >
                An architectural masterpiece is only as good as the concrete poured to support it. Our Civil and Project Management Consultancy (PMC) division ensures that the transition from blueprint to reality is executed with total mathematical precision. 
              </motion.p>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.3 }}
                className="text-sm md:text-base font-light leading-[2.2] text-studio-white/70"
              >
                We control the contractors, command the materials, and enforce the timeline. From deep foundation engineering to the final millimeter of structural alignment, we build with an uncompromising standard.
              </motion.p>
            </div>
          </div>
        </section>

        <section className="w-full py-24 md:py-40 px-8 md:px-16">
          <div className="max-w-[1440px] mx-auto">
            <div className="mb-24">
              <h3 className="text-[10px] tracking-editorial uppercase text-studio-gray-dark border-b border-studio-black/10 pb-6">
                Featured Civil Executions
              </h3>
            </div>

            <div className="flex flex-col space-y-24 md:space-y-40">
              {civilProjects.map((project, index) => (
                <Link
                  to={`/civil-project/${project.id}`} 
                  key={project.id} 
                  className="group grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center cursor-pointer"
                >
                  <div className={`md:col-span-7 ${index % 2 === 1 ? 'md:order-2' : ''}`}>
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                      className="w-full aspect-[4/3] overflow-hidden bg-studio-gray-light"
                    >
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                      />
                    </motion.div>
                  </div>

                  <div className={`md:col-span-4 flex flex-col justify-center ${index % 2 === 1 ? 'md:col-start-2 md:order-1' : 'md:col-start-9'}`}>
                    <span className="text-[10px] tracking-[0.2em] font-medium text-studio-gray-dark mb-4 group-hover:text-studio-black transition-colors">
                      {project.displayNumber} — {project.scale}
                    </span>
                    <h3 className="text-3xl md:text-5xl font-light tracking-tight-heading mb-6 group-hover:opacity-70 transition-opacity">
                      {project.title}
                    </h3>
                    <p className="text-sm font-light uppercase tracking-widest text-studio-black/60 border-l border-studio-black/20 pl-4 mb-8">
                      {project.scope}
                    </p>
                    
                    <div className="flex items-center space-x-2 text-[10px] tracking-[0.2em] uppercase font-medium overflow-hidden">
                      <span className="transform -translate-x-full opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500 text-studio-black">
                        View Case Study
                      </span>
                      <span className="transform -translate-x-12 group-hover:translate-x-0 transition-transform duration-500">
                        &rarr;
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
};

export default CivilPage;