import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, EffectCoverflow } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';
import FadeInSection from '../ui/FadeInSection';

interface Project {
  id: number;
  title: string;
  category: string;
  location: string;
  year: string;
  image: string;
  description: string;
}

const Projects: React.FC = () => {
  const swiperRef = useRef<any>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  
  const projects: Project[] = [
    {
      id: 1,
      title: "Azure Heights Tower",
      category: "Commercial",
      location: "Singapore",
      year: "2023",
      image: "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      description: "A landmark 45-story skyscraper with a distinctive curved façade and sustainable features."
    },
    {
      id: 2,
      title: "Harmony Residence",
      category: "Residential",
      location: "Los Angeles",
      year: "2022",
      image: "https://images.pexels.com/photos/2119713/pexels-photo-2119713.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      description: "Modern single-family home designed with natural materials and expansive indoor-outdoor living spaces."
    },
    {
      id: 3,
      title: "Elysian Gardens",
      category: "Landscape",
      location: "Sydney",
      year: "2021",
      image: "https://images.pexels.com/photos/261327/pexels-photo-261327.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      description: "Award-winning urban park featuring sustainable water management and indigenous plantings."
    },
    {
      id: 4,
      title: "Nova Cultural Center",
      category: "Public",
      location: "Berlin",
      year: "2023",
      image: "https://images.pexels.com/photos/158571/architecture-about-building-modern-158571.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      description: "Multifunctional cultural hub featuring a library, theater, and exhibition spaces."
    },
    {
      id: 5,
      title: "Meridian Offices",
      category: "Commercial",
      location: "New York",
      year: "2022",
      image: "https://images.pexels.com/photos/1579253/pexels-photo-1579253.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      description: "LEED Platinum certified office complex with innovative workspace solutions."
    }
  ];

  const handlePrev = () => {
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.slidePrev();
    }
  };

  const handleNext = () => {
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.slideNext();
    }
  };

  const handleSlideChange = (swiper: any) => {
    setActiveIndex(swiper.activeIndex);
  };

  const handleProjectClick = (projectId: number) => {
    window.location.href = `/projects/${projectId}`;
  };

  return (
    <section id="projects" className="section-padding bg-off-white dark:bg-gray-800">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 md:mb-16">
          <FadeInSection>
            <div className="mb-6 md:mb-0 text-center md:text-left">
              <div className="text-royal-blue dark:text-blue-300 font-medium mb-3">Our Portfolio</div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-outfit font-bold leading-tight">Featured Projects</h2>
            </div>
          </FadeInSection>
          
          <FadeInSection delay={0.2}>
            <div className="flex justify-center md:justify-end space-x-3">
              <button 
                onClick={handlePrev}
                className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white dark:bg-gray-700 flex items-center justify-center shadow-md hover:bg-royal-blue hover:text-white transition-colors touch-manipulation"
                aria-label="Previous project"
              >
                <ChevronLeft size={20} />
              </button>
              <button 
                onClick={handleNext}
                className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white dark:bg-gray-700 flex items-center justify-center shadow-md hover:bg-royal-blue hover:text-white transition-colors touch-manipulation"
                aria-label="Next project"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </FadeInSection>
        </div>
        
        <FadeInSection>
          <Swiper
            ref={swiperRef}
            effect={'coverflow'}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={'auto'}
            coverflowEffect={{
              rotate: 0,
              stretch: 0,
              depth: 100,
              modifier: 2,
              slideShadows: false,
            }}
            pagination={{ clickable: true }}
            modules={[EffectCoverflow, Pagination, Navigation]}
            className="projects-swiper"
            onSlideChange={handleSlideChange}
            spaceBetween={20}
            breakpoints={{
              320: {
                spaceBetween: 15,
              },
              768: {
                spaceBetween: 25,
              },
              1024: {
                spaceBetween: 30,
              },
            }}
            style={{ 
              paddingBottom: '60px',
              marginBottom: '20px',
            }}
          >
            {projects.map((project) => (
              <SwiperSlide 
                key={project.id}
                style={{ 
                  width: 'min(90vw, 600px)',
                  height: 'auto',
                }}
              >
                <motion.div 
                  className="card overflow-hidden rounded-2xl shadow-xl h-full cursor-pointer"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => handleProjectClick(project.id)}
                >
                  <div className="relative aspect-[16/10] md:aspect-[16/9] overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-110"
                      style={{ objectFit: 'cover' }}
                      loading="lazy"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = "https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 text-white">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs md:text-sm font-medium bg-royal-blue/80 px-2 md:px-3 py-1 rounded-full">
                          {project.category}
                        </span>
                        <div className="text-xs md:text-sm">
                          {project.location}, {project.year}
                        </div>
                      </div>
                      <h3 className="text-lg md:text-2xl font-outfit font-semibold">{project.title}</h3>
                    </div>
                  </div>
                  <div className="p-4 md:p-6">
                    <p className="text-gray-700 dark:text-gray-300 mb-4 text-sm md:text-base">
                      {project.description}
                    </p>
                    <button 
                      onClick={() => handleProjectClick(project.id)}
                      className="inline-flex items-center text-royal-blue dark:text-blue-300 font-medium hover:underline text-sm md:text-base"
                    >
                      View Project Details <ExternalLink size={16} className="ml-1" />
                    </button>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </FadeInSection>
        
        <FadeInSection delay={0.3}>
          <div className="text-center mt-8">
            <a href="/projects" className="btn-primary">
              View All Projects <ExternalLink size={18} />
            </a>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
};

export default Projects;