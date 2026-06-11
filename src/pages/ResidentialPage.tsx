import React from 'react';
import { motion } from 'framer-motion';
import FadeInSection from '../components/ui/FadeInSection';

const ResidentialPage: React.FC = () => {
  const residentialProjects = [
    {
      id: 2,
      title: "Harmony Residence",
      location: "Los Angeles",
      year: "2022",
      image: "https://images.pexels.com/photos/2119713/pexels-photo-2119713.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&dpr=2",
      description: "Modern single-family home designed with natural materials and expansive indoor-outdoor living spaces."
    },
    {
      id: 7,
      title: "Urban Loft Complex",
      location: "Chicago",
      year: "2022",
      image: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&dpr=2",
      description: "Contemporary loft apartments with industrial design elements and modern amenities."
    },
    {
      id: 12,
      title: "Coastal Villa Estate",
      location: "Malibu",
      year: "2021",
      image: "https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&dpr=2",
      description: "Luxury oceanfront residence with panoramic views and sustainable design features."
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.pexels.com/photos/2119713/pexels-photo-2119713.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2" 
            alt="Residential Architecture" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-charcoal/40"></div>
        </div>

        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="text-center text-warm-white max-w-4xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-playfair font-medium leading-tight tracking-wide mb-6">
                Residential Projects
              </h1>
              <p className="text-lg md:text-xl font-inter text-warm-white/80 max-w-2xl mx-auto leading-relaxed">
                Crafting homes that reflect the unique lifestyle and aspirations of each family
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <FadeInSection>
              <div className="section-label">Portfolio</div>
              <h2 className="heading-lg mb-8">
                Residential Architecture
              </h2>
              <div className="w-24 h-px bg-soft-gold mx-auto mb-8"></div>
              <p className="text-lg font-inter text-charcoal/80 dark:text-warm-white/80 leading-relaxed">
                Our residential projects range from intimate family homes to luxury estates, 
                each designed to create spaces that nurture and inspire daily life.
              </p>
            </FadeInSection>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            {residentialProjects.map((project, index) => (
              <FadeInSection key={project.id} delay={index * 0.2}>
                <motion.div 
                  className="group cursor-pointer"
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="aspect-[4/5] overflow-hidden mb-6">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="space-y-3">
                    <div className="text-xs font-inter font-medium uppercase tracking-widest text-taupe">
                      Residential • {project.location}
                    </div>
                    <h3 className="text-2xl font-playfair font-medium text-charcoal dark:text-warm-white">
                      {project.title}
                    </h3>
                    <p className="text-charcoal/70 dark:text-warm-white/70 font-inter leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </motion.div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ResidentialPage;