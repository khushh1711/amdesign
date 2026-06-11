import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';
// Import Swiper
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

import FadeInSection from '../ui/FadeInSection';

interface Testimonial {
  id: number;
  name: string;
  position: string;
  company: string;
  quote: string;
  rating: number;
}

const Testimonials: React.FC = () => {
  const swiperRef = useRef<any>(null);
  
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Sarah Johnson",
      position: "CEO",
      company: "Johnson Properties",
      quote: "Working with A & M Design Studio exceeded our expectations. Their attention to detail and innovative approach transformed our vision into a reality that's both beautiful and functional.",
      rating: 5
    },
    {
      id: 2,
      name: "Michael Chen",
      position: "Director",
      company: "Pacific Development",
      quote: "The team at A & M designed our headquarters with exceptional creativity and efficiency. The end result has significantly enhanced our company culture and client experience.",
      rating: 5
    },
    {
      id: 3,
      name: "Emma Rodriguez",
      position: "Lead Architect",
      company: "Urban Innovations",
      quote: "As a fellow architect, I can say that A & M's approach to sustainable design is unmatched. Their integration of eco-friendly solutions never compromises on aesthetics or functionality.",
      rating: 5
    },
    {
      id: 4,
      name: "David Thompson",
      position: "Homeowner",
      company: "Private Residence",
      quote: "From the initial concept to the final construction, A & M guided us through every step with professionalism and care. Our dream home became a reality thanks to their expertise.",
      rating: 5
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

  return (
    <section id="testimonials" className="section-padding relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -left-10 top-1/4 w-40 h-40 bg-royal-blue rounded-full opacity-5"></div>
        <div className="absolute right-0 bottom-0 w-60 h-60 bg-royal-blue rounded-full opacity-5"></div>
      </div>
      
      <div className="container-custom relative z-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
          <FadeInSection>
            <div className="mb-6 md:mb-0">
              <div className="text-royal-blue dark:text-blue-300 font-medium mb-3">Testimonials</div>
              <h2 className="heading-lg">What Our Clients Say</h2>
            </div>
          </FadeInSection>
          
          <FadeInSection delay={0.2}>
            <div className="flex space-x-3">
              <button 
                onClick={handlePrev}
                className="w-12 h-12 rounded-full bg-white dark:bg-gray-700 flex items-center justify-center shadow-md hover:bg-royal-blue hover:text-white transition-colors"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={24} />
              </button>
              <button 
                onClick={handleNext}
                className="w-12 h-12 rounded-full bg-white dark:bg-gray-700 flex items-center justify-center shadow-md hover:bg-royal-blue hover:text-white transition-colors"
                aria-label="Next testimonial"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </FadeInSection>
        </div>
        
        <FadeInSection>
          <Swiper
            ref={swiperRef}
            slidesPerView={1}
            spaceBetween={30}
            modules={[Pagination, Navigation, Autoplay]}
            pagination={{ clickable: true }}
            breakpoints={{
              640: {
                slidesPerView: 1,
              },
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 2,
                spaceBetween: 30
              },
            }}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            style={{ paddingBottom: '60px' }}
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <motion.div 
                  className="glass-card p-8 h-full"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-start mb-6">
                    <Quote size={40} className="text-royal-blue/30 dark:text-royal-blue/20 mr-4 flex-shrink-0" />
                    <p className="text-gray-700 dark:text-gray-300 italic">"{testimonial.quote}"</p>
                  </div>
                  
                  <div className="flex justify-between items-end">
                    <div>
                      <h4 className="font-outfit font-semibold text-gray-900 dark:text-white">{testimonial.name}</h4>
                      <p className="text-gray-600 dark:text-gray-400">
                        {testimonial.position}, {testimonial.company}
                      </p>
                    </div>
                    <div className="flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} size={16} className="text-warning fill-warning" />
                      ))}
                    </div>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </FadeInSection>
      </div>
    </section>
  );
};

export default Testimonials;