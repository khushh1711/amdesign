import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const getProjectData = (id: string | undefined) => {
  return {
    id: id || "R01",
    name: "Harmony Residence",
    category: "Residential",
    location: "Los Angeles, CA",
    year: "2025",
    area: "8,500 sq ft",
    client: "Private",
    heroImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2940&auto=format&fit=crop",
    concept: "Situated on a steep hillside, the Harmony Residence was conceived as a dialogue between heavy, grounded concrete and weightless, transparent glass.",
    details: "The design negotiates the complex topography by embedding the private quarters into the bedrock, while the living spaces cantilever outward, suspended in the tree canopy. The material palette is strictly limited to board-formed concrete, blackened steel, and warm white oak. This intentional restraint forces the eye outward toward the panoramic views of the basin, making the landscape the primary artwork of the home.",
    images: [
      { url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2940&auto=format&fit=crop", type: "portrait", colSpan: "col-span-1 md:col-span-5" },
      { url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2906&auto=format&fit=crop", type: "landscape", colSpan: "col-span-1 md:col-span-6 md:col-start-7 md:mt-40" },
      { url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2940&auto=format&fit=crop", type: "full", colSpan: "col-span-1 md:col-span-12 mt-12 md:mt-24" },
    ],
    nextProject: {
      id: "R02",
      name: "Cliffside Villa",
      image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2940&auto=format&fit=crop"
    }
  };
};

const ProjectPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const project = getProjectData(projectId);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [projectId]);

  return (
    <div className="min-h-screen bg-studio-white selection:bg-studio-black selection:text-studio-white">
      {/* We force the Navbar to be solid/black text because it now sits on a pure white background */}
      <Navbar forceSolid={true} />

      <main className="pt-32 md:pt-48">
        {/* 1. THE EDITORIAL HEADER (No more full-screen generic image) */}
        <header className="w-full px-8 md:px-16 mb-24 md:mb-40">
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-end">
            
            {/* Left Side: Massive Typography & Ledger */}
            <div className="md:col-span-5 flex flex-col justify-end">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="text-[10px] tracking-editorial uppercase text-studio-gray-dark mb-6">
                  {project.category} • {project.year}
                </p>
                {/* Notice the incredibly tight line-height and massive font size */}
                <h1 className="text-5xl md:text-7xl lg:text-[6.5rem] font-light tracking-tighter leading-[0.95] text-studio-black mb-16 md:mb-24">
                  {project.name.split(' ').map((word, i) => (
                    <React.Fragment key={i}>
                      {word}<br/>
                    </React.Fragment>
                  ))}
                </h1>
              </motion.div>

              {/* Integrated Ledger (Moved up from below the image) */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.3 }}
                className="grid grid-cols-2 gap-8 border-t border-studio-black/10 pt-8"
              >
                <LedgerItem label="Location" value={project.location} />
                <LedgerItem label="Client" value={project.client} />
                <LedgerItem label="Area" value={project.area} />
                <LedgerItem label="Year" value={project.year} />
              </motion.div>
            </div>

            {/* Right Side: Constrained, Museum-style Image */}
            <div className="md:col-span-7">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="w-full aspect-[4/5] md:aspect-[3/4] lg:aspect-[4/3] overflow-hidden bg-studio-gray-light"
              >
                <img
                  src={project.heroImage}
                  alt={project.name}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>

          </div>
        </header>

        {/* 2. DESIGN NARRATIVE */}
        <section className="w-full pb-24 md:pb-40 px-8 md:px-16">
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
            <div className="col-span-1 md:col-span-4">
              <h2 className="text-[9px] md:text-[10px] tracking-editorial uppercase text-studio-gray-dark sticky top-32">
                Concept & Realization
              </h2>
            </div>
            <div className="col-span-1 md:col-span-7 md:col-start-6">
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="text-2xl md:text-3xl font-light leading-[1.6] text-studio-black mb-12"
              >
                {project.concept}
              </motion.p>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="text-sm md:text-base font-light leading-[2.2] text-studio-gray-dark max-w-[600px]"
              >
                {project.details}
              </motion.p>
            </div>
          </div>
        </section>

        {/* 3. THE VISUAL ESSAY (Staggered Grid) */}
        <section className="w-full pb-24 md:pb-40 px-8 md:px-16">
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-start">
            {project.images.map((img, index) => (
              <div key={index} className={img.colSpan}>
                <motion.div 
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                  className={`w-full overflow-hidden bg-studio-gray-light ${img.type === 'portrait' ? 'aspect-[3/4] md:h-[800px]' : img.type === 'landscape' ? 'aspect-[4/3] md:h-[600px]' : 'aspect-video md:aspect-[21/9] md:h-[800px]'}`}
                >
                  <img 
                    src={img.url} 
                    alt={`${project.name} detail ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. NEXT PROJECT ANCHOR */}
        <Link to={`/project/${project.nextProject.id}`} className="block relative w-full h-[60svh] bg-studio-black overflow-hidden group">
          <div className="absolute inset-0 w-full h-full transition-transform duration-1000 ease-cinema group-hover:scale-105">
            <img 
              src={project.nextProject.image} 
              alt={project.nextProject.name}
              className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-1000 ease-cinema"
            />
          </div>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-10">
            <span className="text-studio-white/60 text-[9px] tracking-[0.4em] uppercase mb-6 transition-transform duration-700 transform translate-y-4 group-hover:translate-y-0">
              Next Project
            </span>
            <h2 className="text-studio-white text-5xl md:text-7xl font-light tracking-tight-heading transition-transform duration-700 transform translate-y-4 group-hover:translate-y-0">
              {project.nextProject.name}
            </h2>
          </div>
        </Link>
      </main>

      <Footer />
    </div>
  );
};

const LedgerItem = ({ label, value }: { label: string, value: string }) => (
  <div className="flex flex-col">
    <span className="text-[9px] tracking-editorial uppercase text-studio-gray-dark mb-2">
      {label}
    </span>
    <span className="text-sm md:text-base font-light text-studio-black">
      {value}
    </span>
  </div>
);

export default ProjectPage;