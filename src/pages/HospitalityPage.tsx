import React from 'react';
import { motion } from 'framer-motion';
import FadeInSection from '../components/ui/FadeInSection';

const HospitalityPage: React.FC = () => {
  const hospitalityProjects = [
    {
      id: 6,
      title: "Serenity Spa Resort",
      location: "Bali",
      year: "2023",
      image: "https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&dpr=2",
      description: "Luxury wellness retreat designed to harmonize with the natural tropical environment."
    },
    {
      id: 13,
      title: "Mountain Lodge Retreat",
      location: "Aspen",
      year: "2022",
      image: "https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&dpr=2",
      description: "Alpine resort combining rustic charm with modern luxury amenities."
    },
    {
      id: 14,
      title: "Urban Boutique Hotel",
      location: "Tokyo",
      year: "2023",
      image: "https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg?auto=compress&cs=tinysrgb&w=800&h=1000&dpr=2",
      description: "Contemporary hotel design that reflects the vibrant energy of the city."
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.pexels.com/photos/1134176/pexels-photo-1134176.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2" 
            alt="Hospitality Architecture" 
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
                Hospitality Projects
              </h1>
              <p className="text-lg md:text-xl font-inter text-warm-white/80 max-w-2xl mx-auto leading-relaxed">
                Creating memorable experiences through thoughtful hospitality design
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
                Hospitality Architecture
              </h2>
              <div className="w-24 h-px bg-soft-gold mx-auto mb-8"></div>
              <p className="text-lg font-inter text-charcoal/80 dark:text-warm-white/80 leading-relaxed">
                Our hospitality projects create immersive environments that enhance guest experiences, 
                from luxury resorts to boutique hotels and wellness retreats.
              </p>
            </FadeInSection>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            {hospitalityProjects.map((project, index) => (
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
                      Hospitality • {project.location}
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

export default HospitalityPage;