import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

// Define the structure of our project data
interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  gridArea: string; // Tailwind classes to control the asymmetrical layout
  delay: number;
}

const projects: Project[] = [
  {
    id: "01",
    title: "The Glass Pavilion",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2940&auto=format&fit=crop",
    gridArea: "col-span-1 md:col-span-8", // Massive landscape
    delay: 0.1,
  },
  {
    id: "02",
    title: "Ridge Residence",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2940&auto=format&fit=crop",
    gridArea: "col-span-1 md:col-span-4 md:mt-32", // Tall portrait, pushed down
    delay: 0.3,
  },
  {
    id: "03",
    title: "Cultural Center",
    category: "Design & Build",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2940&auto=format&fit=crop",
    gridArea: "col-span-1 md:col-span-6 md:col-start-4", // Centered landscape
    delay: 0.2,
  },
];

const FeaturedProjects: React.FC = () => {
  return (
    <section className="w-full bg-studio-white py-24 md:py-40 px-8 md:px-16">
      <div className="max-w-[1440px] mx-auto">
        
        {/* Section Header */}
        <div className="flex justify-between items-end mb-16 md:mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-2xl md:text-4xl font-light tracking-tight-heading text-studio-black"
          >
            Selected Works
          </motion.h2>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <Link 
              to="/projects" 
              className="hidden md:inline-block text-[10px] tracking-editorial uppercase text-studio-black hover:opacity-60 transition-opacity duration-400"
            >
              View All Projects —
            </Link>
          </motion.div>
        </div>

        {/* Asymmetrical Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
          {projects.map((project) => (
            <Link 
              to={`/projects/${project.id}`} 
              key={project.id}
              className={`block group ${project.gridArea}`}
            >
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.2, delay: project.delay, ease: [0.16, 1, 0.3, 1] }}
                className="w-full"
              >
                {/* Image Container with Overflow Hidden for the scale effect */}
                <div className="relative w-full overflow-hidden bg-studio-gray-light aspect-[4/3] md:aspect-auto md:h-[600px]">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-1200 ease-cinema group-hover:scale-105"
                  />
                </div>
                
                {/* Project Meta Data */}
                <div className="mt-6 flex justify-between items-start">
                  <div>
                    <h3 className="text-lg md:text-xl font-light text-studio-black mb-1">
                      {project.title}
                    </h3>
                    <p className="text-[10px] tracking-editorial uppercase text-studio-gray-dark">
                      {project.category}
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

        {/* Mobile View All Button */}
        <div className="mt-16 text-center md:hidden">
          <Link 
            to="/projects" 
            className="inline-block text-[10px] tracking-editorial uppercase text-studio-black border-b border-studio-black pb-1"
          >
            View All Projects
          </Link>
        </div>

      </div>
    </section>
  );
};

export default FeaturedProjects;