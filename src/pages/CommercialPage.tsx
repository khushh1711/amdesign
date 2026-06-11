import React from 'react';
import { motion } from 'framer-motion';
import FadeInSection from '../components/ui/FadeInSection';

const CommercialPage: React.FC = () => {
  const commercialProjects = [
    {
      id: 1,
      title: "Azure Heights Tower",
      location: "Singapore",
      year: "2023",
      image: "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&dpr=2",
      description: "A landmark 45-story skyscraper with a distinctive curved façade and sustainable features."
    },
    {
      id: 5,
      title: "Meridian Offices",
      location: "New York",
      year: "2022",
      image: "https://images.pexels.com/photos/1579253/pexels-photo-1579253.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&dpr=2",
      description: "LEED Platinum certified office complex with innovative workspace solutions."
    },
    {
      id: 11,
      title: "Tech Innovation Hub",
      location: "San Francisco",
      year: "2023",
      image: "https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&dpr=2",
      description: "State-of-the-art technology campus designed to foster innovation and collaboration."
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2" 
            alt="Commercial Architecture" 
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
                Commercial Projects
              </h1>
              <p className="text-lg md:text-xl font-inter text-warm-white/80 max-w-2xl mx-auto leading-relaxed">
                Creating inspiring workspaces that enhance productivity and reflect corporate identity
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
                Commercial Architecture
              </h2>
              <div className="w-24 h-px bg-soft-gold mx-auto mb-8"></div>
              <p className="text-lg font-inter text-charcoal/80 dark:text-warm-white/80 leading-relaxed">
                Our commercial projects range from corporate headquarters to mixed-use developments, 
                each designed to create environments that inspire productivity and innovation.
              </p>
            </FadeInSection>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            {commercialProjects.map((project, index) => (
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
                      Commercial • {project.location}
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

export default CommercialPage;