import React, { useEffect, useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

// ALL 3 PROJECTS NOW READY FOR REAL-WORLD DATA
const civilDatabase: Record<string, any> = {
  "civ-01": {
    title: "The Concrete Monolith",
    category: "Civil Execution",
    client: "Confidential Conglomerate",
    location: "Palanpur, Gujarat",
    scale: "2,900 SQ FT",
    year: "2025",
    narrative: "This project required absolute structural uncompromising. Situated on a highly irregular topographical footprint, our Civil division was tasked with anchoring a 12,400 square foot concrete superstructure into solid bedrock. Every pour, every steel junction, and every material finish was managed with extreme precision to ensure the architect's raw vision was preserved without a single millimeter of compromise.",
    
    // --> REAL WORLD TEST: Pulling the Hero Image from your local 'After' folder
    heroImage: "/civil-project/After/civ-06.jpg", 
    
    gallery: [
      // --> REAL WORLD TEST: Your local before/after files
      {
        before: "/civil-project/Before/civ-01.jpg", 
        after: "/civil-project/After/civ-06.jpg"   
      },
      // Item with NO before image - Handled gracefully!
      {
        before: "/civil-project/Before/civ-01.jpg", 
        after: "/civil-project/After/civ-07.png"  
      },
      {
        before: "/civil-project/Before/civ-02.jpg",
        after: "/civil-project/After/civ-02.jpg"  
      },
      {
        before: "/civil-project/Before/civ-03.jpg", 
        after: "/civil-project/After/civ-03.jpg"   
      },
      {
        before: "/civil-project/Before/civ-04.jpg", 
        after: "/civil-project/After/civ-04.jpg"  
      },
      {
        before: "/civil-project/Before/civ-04.jpg", 
        after: "/civil-project/After/civ-05.jpg"  
      },  
    ]
  },
  "civ-02": {
    title: "Canyon Edge Foundation",
    category: "Site Engineering",
    client: "Private Developer",
    location: "Lonavala, Maharashtra",
    scale: "8,200 SQ FT",
    year: "2024",
    narrative: "Executing a foundation on a 45-degree incline requires total mastery of soil mechanics and structural tension. We engineered a massive retaining wall system and deep-pile foundations to safely anchor this structure to the cliff face. The logistical constraints required custom mixing on-site and zero-tolerance structural framing.",
    heroImage: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2000&q=80",
    gallery: [
      {
        before: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2000&q=80",
        after: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2000&q=80"
      },
      {
        before: "https://images.unsplash.com/photo-1541888086425-d81bb19240f5?auto=format&fit=crop&w=2000&q=80",
        after: "https://images.unsplash.com/photo-1431578500526-0d4512857154?auto=format&fit=crop&w=2000&q=80"
      },
      {
        before: "https://images.unsplash.com/photo-1508450859948-4e04fabaa4ea?auto=format&fit=crop&w=2000&q=80",
        after: "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=2000&q=80"
      },
      {
        before: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=2000&q=80",
        after: "https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=2000&q=80"
      },
      {
        before: "https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?auto=format&fit=crop&w=2000&q=80",
        after: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2000&q=80"
      }
    ]
  },
  "civ-03": {
    title: "Urban Commercial Core",
    category: "End-to-End PMC",
    client: "Tech Park Ventures",
    location: "Ahmedabad, Gujarat",
    scale: "45,000 SQ FT",
    year: "2023",
    narrative: "A massive, multi-phase urban development requiring rigorous Project Management Consultancy. We oversaw the pouring of over 10,000 cubic meters of high-grade concrete while maintaining an aggressive 14-month delivery schedule. Our division enforced strict material tolerances, ensuring the structural exoskeleton was executed flawlessly.",
    heroImage: "https://images.unsplash.com/photo-1581094794329-auto=format&fit=crop&w=2000&q=80",
    gallery: [
      {
        before: "https://images.unsplash.com/photo-1541888086425-d81bb19240f5?auto=format&fit=crop&w=2000&q=80",
        after: "https://images.unsplash.com/photo-1428366890462-dd4baecf492b?auto=format&fit=crop&w=2000&q=80"
      },
      {
        before: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2000&q=80",
        after: "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=2000&q=80"
      },
      {
        before: "https://images.unsplash.com/photo-1508450859948-4e04fabaa4ea?auto=format&fit=crop&w=2000&q=80",
        after: "https://images.unsplash.com/photo-1555636222-cae831e670b3?auto=format&fit=crop&w=2000&q=80"
      },
      {
        before: "https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?auto=format&fit=crop&w=2000&q=80",
        after: "https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=2000&q=80"
      },
      {
        before: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=2000&q=80",
        after: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2000&q=80"
      }
    ]
  }
};

const CivilProjectPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const [viewMode, setViewMode] = useState<'before' | 'after'>('after');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [projectId]);

  if (!projectId || !civilDatabase[projectId]) {
    return <Navigate to="/projects/civil-pmc" />;
  }

  const project = civilDatabase[projectId];

  return (
    <div className="min-h-screen bg-studio-white selection:bg-studio-black selection:text-studio-white">
      <Navbar forceSolid={true} />
      
      <main className="pt-32 md:pt-48 pb-24 md:pb-40">
        <div className="max-w-[1440px] mx-auto px-8 md:px-16 grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-24 items-start">
          
          {/* LEFT SIDE: Sticky Data Dashboard */}
          <div className="md:col-span-5 md:sticky md:top-32 flex flex-col">
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-[10px] tracking-[0.4em] uppercase text-studio-gray-dark mb-4"
            >
              {project.category} / ID: {projectId.toUpperCase()}
            </motion.p>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tighter leading-[1.1] text-studio-black mb-12"
            >
              {project.title}
            </motion.h1>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="grid grid-cols-2 gap-x-8 gap-y-8 border-y border-studio-black/10 py-8 mb-12"
            >
              <SpecBlock label="Location" value={project.location} />
              <SpecBlock label="Client" value={project.client} />
              <SpecBlock label="Scale" value={project.scale} />
              <SpecBlock label="Completed" value={project.year} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <h2 className="text-xs tracking-editorial uppercase text-studio-black font-medium mb-4 flex items-center">
                <span className="w-4 h-[1px] bg-studio-black mr-4"></span>
                The Directive
              </h2>
              <p className="text-sm md:text-base font-light leading-loose text-studio-gray-dark">
                {project.narrative}
              </p>
            </motion.div>
          </div>

          {/* RIGHT SIDE: Interactive Dossier */}
          <div className="md:col-span-7 flex flex-col mt-16 md:mt-0 relative">
            
            {/* THE TOGGLE SWITCH */}
            <div className="flex items-center space-x-8 mb-16 border-b border-studio-black/10 pb-6 sticky top-24 md:top-32 z-20 bg-studio-white/90 backdrop-blur-md pt-4 -mt-4">
              <span className="text-[10px] tracking-[0.2em] uppercase text-studio-gray-dark mr-auto">
                Execution State:
              </span>
              <button 
                onClick={() => setViewMode('before')} 
                className={`text-xs tracking-[0.2em] uppercase transition-all duration-300 ${viewMode === 'before' ? 'text-studio-black font-medium' : 'text-studio-black/30 hover:text-studio-black/60'}`}
              >
                Raw / Before
              </button>
              <button 
                onClick={() => setViewMode('after')} 
                className={`text-xs tracking-[0.2em] uppercase transition-all duration-300 ${viewMode === 'after' ? 'text-studio-black font-medium' : 'text-studio-black/30 hover:text-studio-black/60'}`}
              >
                Finished / After
              </button>
            </div>

            {/* THE GALLERY - Natural Height Flow with Invisible Shield */}
            <div className="flex flex-col space-y-16 md:space-y-24">
              {project.gallery.map((pair: any, index: number) => {
                
                let alignClass = "w-full"; 
                if (index % 3 === 1) {
                  alignClass = "w-full md:w-[85%] md:ml-auto"; 
                } else if (index % 3 === 2) {
                  alignClass = "w-full md:w-[90%]"; 
                }

                return (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={`${alignClass} bg-studio-gray-light/20 p-2 md:p-4 border border-studio-black/5 shadow-sm`}
                  >
                    <div className="relative w-full h-full overflow-hidden">
                      {/* Base Image (After) - Shielded */}
                      <img 
                        src={pair.after} 
                        alt={`${project.title} Finished`} 
                        className="w-full h-auto object-contain block select-none"
                        onContextMenu={(e) => e.preventDefault()} 
                        onDragStart={(e) => e.preventDefault()}
                      />
                      
                      {/* Overlay Image (Before) - Shielded */}
                      {pair.before && (
                        <img 
                          src={pair.before} 
                          alt={`${project.title} Raw`} 
                          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out select-none ${viewMode === 'before' ? 'opacity-100' : 'opacity-0'}`} 
                          onContextMenu={(e) => e.preventDefault()} 
                          onDragStart={(e) => e.preventDefault()}
                        />
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </main>

      <section className="w-full py-24 bg-studio-black text-studio-white flex items-center justify-center text-center px-8 cursor-pointer group border-t border-studio-white/10">
        <Link to="/projects/civil-pmc" className="flex flex-col items-center">
          <span className="text-[10px] tracking-[0.3em] uppercase text-studio-white/50 mb-6">Execution Complete</span>
          <div className="flex items-center space-x-4">
            <span className="text-3xl md:text-5xl font-light tracking-tight group-hover:opacity-70 transition-opacity">
              Return to Roster
            </span>
            <span className="text-2xl md:text-3xl transform transition-transform duration-500 group-hover:translate-x-4 opacity-50 group-hover:opacity-100">
              &rarr;
            </span>
          </div>
        </Link>
      </section>

      <Footer />
    </div>
  );
};

const SpecBlock = ({ label, value }: { label: string, value: string }) => (
  <div className="flex flex-col">
    <span className="text-[9px] tracking-editorial uppercase text-studio-gray-dark mb-1">{label}</span>
    <span className="text-sm font-medium text-studio-black uppercase tracking-wider">{value}</span>
  </div>
);

export default CivilProjectPage;