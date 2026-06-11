import React from 'react';
import { motion } from 'framer-motion';
import FadeInSection from '../ui/FadeInSection';
import AnimatedText from '../ui/AnimatedText';

const About: React.FC = () => {
  const timelineItems = [
    {
      year: "2010",
      title: "Founded in New York",
      description: "A & M Design Studio was established by partners Alex Martin and Maria Chen."
    },
    {
      year: "2015",
      title: "First Major Award",
      description: "Received the prestigious International Design Excellence Award."
    },
    {
      year: "2018",
      title: "Expanded Services",
      description: "Added Civil Engineering and Landscaping divisions to our service portfolio."
    },
    {
      year: "2023",
      title: "Global Recognition",
      description: "Named one of the Top 10 Architecture Firms by Architecture Today."
    }
  ];

  return (
    <section id="about" className="section-padding">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Image Gallery */}
          <FadeInSection direction="right">
            <div className="relative order-2 lg:order-1">
              {/* Main Image */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="rounded-2xl overflow-hidden shadow-xl"
              >
                <img 
                  src="https://images.pexels.com/photos/1170412/pexels-photo-1170412.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                  alt="Architects working on a project" 
                  className="w-full h-auto object-cover aspect-[4/3]"
                />
              </motion.div>
              
              {/* Floating Image 1 */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="absolute -bottom-6 -left-6 md:-bottom-8 md:-left-8 w-24 h-24 md:w-32 md:h-32 lg:w-48 lg:h-48 rounded-xl overflow-hidden shadow-lg border-4 border-white dark:border-gray-800"
              >
                <img 
                  src="https://images.pexels.com/photos/2079234/pexels-photo-2079234.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                  alt="Architecture blueprints" 
                  className="w-full h-full object-cover"
                />
              </motion.div>
              
              {/* Decorative Elements */}
              <div className="absolute -bottom-4 right-8 h-16 w-16 md:h-20 md:w-20 bg-royal-blue rounded-full opacity-10 blur-xl"></div>
              <div className="absolute top-8 -right-4 h-12 w-12 md:h-16 md:w-16 bg-royal-blue rounded-lg"></div>
            </div>
          </FadeInSection>
          
          {/* Right Column - Content */}
          <div className="order-1 lg:order-2">
            <FadeInSection direction="left">
              <div className="text-royal-blue dark:text-blue-300 font-medium mb-3">Our Story</div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-outfit font-bold leading-tight mb-6">A Decade of Design Excellence</h2>
              <p className="text-gray-700 dark:text-gray-300 mb-6 md:mb-8 text-base md:text-lg leading-relaxed">
                A & M Design Studio was born from the collaborative vision of two passionate architects 
                determined to create spaces that inspire. Today, we're a team of over 50 architects, 
                engineers, and designers united by a commitment to excellence.
              </p>
              <p className="text-gray-700 dark:text-gray-300 mb-8 md:mb-10 leading-relaxed">
                Our philosophy centers on the belief that great design should balance beauty, 
                functionality, and sustainability. Every project begins with a deep understanding 
                of our clients' needs and aspirations, followed by a creative process that 
                challenges conventions while respecting practical constraints.
              </p>
            </FadeInSection>
            
            {/* Timeline */}
            <div className="space-y-6">
              <h3 className="text-xl md:text-2xl font-outfit font-semibold mb-4">Our Journey</h3>
              
              <div className="space-y-6 md:space-y-8 relative">
                {/* Vertical Line */}
                <div className="absolute left-3.5 top-2 bottom-2 w-0.5 bg-gray-200 dark:bg-gray-700"></div>
                
                {timelineItems.map((item, index) => (
                  <FadeInSection key={index} delay={index * 0.1}>
                    <div className="flex">
                      <div className="flex-shrink-0 mr-4">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-royal-blue text-white font-bold relative z-10">
                          {/* Year marker dot */}
                        </div>
                      </div>
                      <div>
                        <div className="flex flex-col sm:flex-row sm:items-baseline mb-1">
                          <div className="text-royal-blue dark:text-blue-300 font-bold mr-3 text-sm md:text-base">{item.year}</div>
                          <h4 className="font-outfit font-semibold text-gray-900 dark:text-white text-sm md:text-base">{item.title}</h4>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base">{item.description}</p>
                      </div>
                    </div>
                  </FadeInSection>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;