import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const categoryData = {
  residential: {
    title: "Residential Architecture",
    description: "Our residential projects range from intimate family homes to luxury estates, each designed to create spaces that nurture and inspire daily life through exact precision and atmospheric lighting.",
    heroImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2940&auto=format&fit=crop",
    projects: [
      { id: "R01", name: "Harmony Residence", location: "Los Angeles", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2906&auto=format&fit=crop", span: "col-span-1 md:col-span-8", delay: 0.1 },
      { id: "R02", name: "Cliffside Villa", location: "Malibu", image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2940&auto=format&fit=crop", span: "col-span-1 md:col-span-4 md:mt-32", delay: 0.3 },
      { id: "R03", name: "Urban Loft", location: "New York", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2940&auto=format&fit=crop", span: "col-span-1 md:col-span-5", delay: 0.2 },
      { id: "R04", name: "The Glass House", location: "Portland", image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2940&auto=format&fit=crop", span: "col-span-1 md:col-span-7 md:mt-16", delay: 0.4 },
    ]
  },
  commercial: {
    title: "Commercial Spaces",
    description: "Designing environments that foster collaboration, reflect corporate identity, and adapt to the evolving nature of modern work.",
    heroImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2940&auto=format&fit=crop",
    projects: [
      { id: "C01", name: "The Nexus Tower", location: "London", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2940&auto=format&fit=crop", span: "col-span-1 md:col-span-12", delay: 0.1 },
      { id: "C02", name: "Tech Hub", location: "Berlin", image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=2940&auto=format&fit=crop", span: "col-span-1 md:col-span-6", delay: 0.2 },
      { id: "C03", name: "Retail Flagship", location: "Tokyo", image: "https://images.unsplash.com/photo-1542038383344-77e8fb1f32a7?q=80&w=2940&auto=format&fit=crop", span: "col-span-1 md:col-span-6 md:mt-24", delay: 0.3 },
    ]
  },
  // ---> HERE IS YOUR NEW HOSPITALITY SECTION <---
  hospitality: {
    title: "Hospitality Architecture",
    description: "In luxury hospitality, every millimeter of space must be curated to evoke an emotional response. From exclusive resorts to immersive dining environments, we craft unforgettable architectural experiences.",
    heroImage: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2940&auto=format&fit=crop",
    projects: [
      { id: "H01", name: "Amanpuri Resort", location: "Phuket", image: "https://images.unsplash.com/photo-1542314831-c6a4d14d8c53?q=80&w=2940&auto=format&fit=crop", span: "col-span-1 md:col-span-8", delay: 0.1 },
      { id: "H02", name: "Desert Sanctuary", location: "Sedona", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2940&auto=format&fit=crop", span: "col-span-1 md:col-span-4 md:mt-32", delay: 0.3 },
      { id: "H03", name: "The Grand Atrium", location: "Dubai", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2940&auto=format&fit=crop", span: "col-span-1 md:col-span-5", delay: 0.2 },
      { id: "H04", name: "Alpine Retreat", location: "Swiss Alps", image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=2940&auto=format&fit=crop", span: "col-span-1 md:col-span-7 md:mt-16", delay: 0.4 },
    ]
  },
  "design-build": {
    title: "Design & Build",
    description: "An integrated approach where design and construction unite, ensuring absolute precision, cost control, and architectural integrity from concept to completion.",
    heroImage: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2831&auto=format&fit=crop",
    projects: [
      { id: "DB1", name: "Cultural Center", location: "Oslo", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2940&auto=format&fit=crop", span: "col-span-1 md:col-span-8", delay: 0.1 },
      { id: "DB2", name: "Museum Annex", location: "Paris", image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2940&auto=format&fit=crop", span: "col-span-1 md:col-span-4 md:mt-32", delay: 0.3 },
    ]
  }
};

const CategoryPage: React.FC = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const data = categoryData[(categoryId as keyof typeof categoryData)] || categoryData.residential;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [categoryId]);

  // Split title to create a beautiful typographic hierarchy
  const titleWords = data.title.split(' ');
  const firstWord = titleWords[0];
  const restOfTitle = titleWords.slice(1).join(' ');

  return (
    <div className="min-h-screen bg-studio-white selection:bg-studio-black selection:text-studio-white">
      {/* Navbar forced solid so it shows clearly against the pure white background */}
      <Navbar forceSolid={true} />

      <main className="pt-32 md:pt-48">
        
        {/* 1. THE EDITORIAL HEADER LOCKUP */}
        <header className="w-full px-8 md:px-16 mb-16 md:mb-24">
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-end">
            
            {/* Massive Title */}
            <div className="md:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="text-[10px] tracking-[0.3em] uppercase text-studio-gray-dark mb-8">
                  Portfolio Collection
                </p>
                <h1 className="text-6xl md:text-8xl lg:text-[7.5rem] font-light tracking-tighter leading-[0.9] text-studio-black">
                  {firstWord} <br />
                  <span className="text-4xl md:text-6xl lg:text-[5rem] text-studio-gray-dark opacity-80 tracking-tight">
                    {restOfTitle}
                  </span>
                </h1>
              </motion.div>
            </div>

            {/* Philosophy Text */}
            <div className="md:col-span-5 pb-2 md:pb-4">
               <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="text-sm md:text-base font-light leading-[2.2] text-studio-gray-dark max-w-[500px]"
              >
                {data.description}
              </motion.p>
            </div>

          </div>
        </header>

        {/* 2. THE FRAMED MASTERPIECE HERO */}
        <div className="w-full px-8 md:px-16 mb-24 md:mb-40">
           <div className="max-w-[1440px] mx-auto">
             <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="w-full aspect-video md:aspect-[21/9] overflow-hidden bg-studio-gray-light"
             >
                <img 
                  src={data.heroImage} 
                  alt={data.title}
                  className="w-full h-full object-cover" 
                />
             </motion.div>
           </div>
        </div>

        {/* 3. ASYMMETRICAL GALLERY - The Projects */}
        <section className="w-full pb-24 md:pb-40 px-8 md:px-16">
          <div className="max-w-[1440px] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-start">
              {data.projects.map((project) => (
                <Link 
                  to={`/project/${project.id}`} 
                  key={project.id} 
                  className={`group block ${project.span}`}
                >
                  <motion.div 
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1.2, delay: project.delay, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full"
                  >
                    <div className="relative w-full overflow-hidden bg-studio-gray-light aspect-[4/3] md:aspect-auto md:h-[600px]">
                      <img 
                        src={project.image} 
                        alt={project.name}
                        className="w-full h-full object-cover transition-transform duration-1200 ease-cinema group-hover:scale-105"
                      />
                    </div>
                    <div className="mt-6 flex justify-between items-start">
                      <div>
                        <h3 className="text-lg md:text-xl font-light text-studio-black mb-1 group-hover:opacity-70 transition-opacity">
                          {project.name}
                        </h3>
                        <p className="text-[10px] tracking-editorial uppercase text-studio-gray-dark">
                          {project.location}
                        </p>
                      </div>
                      <span className="text-[10px] tracking-editorial uppercase text-studio-gray-dark">
                        {project.id}
                      </span>
                    </div>
                  </motion.div>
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

export default CategoryPage;