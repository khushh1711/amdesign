import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Building2, ArrowLeft } from 'lucide-react';
import FadeInSection from '../components/ui/FadeInSection';

interface ProjectDetail {
  id: number;
  title: string;
  category: string;
  location: string;
  year: string;
  client: string;
  area: string;
  description: string;
  challenge: string;
  solution: string;
  mainImage: string;
  gallery: string[];
}

const ProjectDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  // In a real app, this would be fetched from an API
  const projects: { [key: string]: ProjectDetail } = {
    '1': {
      id: 1,
      title: "Azure Heights Tower",
      category: "Commercial",
      location: "Singapore",
      year: "2023",
      client: "Azure Development Corp",
      area: "45,000 sq ft",
      description: "A landmark 45-story skyscraper with a distinctive curved façade and sustainable features.",
      challenge: "The primary challenge was to create a sustainable, energy-efficient building while maintaining its aesthetic appeal and functionality.",
      solution: "We implemented cutting-edge green technologies and innovative design solutions to achieve LEED Platinum certification.",
      mainImage: "https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      gallery: [
        "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        "https://images.pexels.com/photos/2119713/pexels-photo-2119713.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        "https://images.pexels.com/photos/261327/pexels-photo-261327.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
      ]
    },
    '2': {
      id: 2,
      title: "Harmony Residence",
      category: "Residential",
      location: "Los Angeles",
      year: "2022",
      client: "Private Client",
      area: "8,500 sq ft",
      description: "Modern single-family home designed with natural materials and expansive indoor-outdoor living spaces.",
      challenge: "Creating a seamless connection between indoor and outdoor spaces while maintaining privacy and energy efficiency.",
      solution: "We designed large sliding glass walls, natural ventilation systems, and integrated landscaping to blur the boundaries between inside and outside.",
      mainImage: "https://images.pexels.com/photos/2119713/pexels-photo-2119713.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      gallery: [
        "https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        "https://images.pexels.com/photos/261327/pexels-photo-261327.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
      ]
    },
    '3': {
      id: 3,
      title: "Elysian Gardens",
      category: "Landscape",
      location: "Sydney",
      year: "2021",
      client: "Sydney City Council",
      area: "12 acres",
      description: "Award-winning urban park featuring sustainable water management and indigenous plantings.",
      challenge: "Transforming an abandoned industrial site into a thriving urban oasis while managing stormwater runoff.",
      solution: "We implemented bioswales, rain gardens, and native plant communities to create a self-sustaining ecosystem.",
      mainImage: "https://images.pexels.com/photos/261327/pexels-photo-261327.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      gallery: [
        "https://images.pexels.com/photos/2119713/pexels-photo-2119713.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        "https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
      ]
    },
    '4': {
      id: 4,
      title: "Nova Cultural Center",
      category: "Public",
      location: "Berlin",
      year: "2023",
      client: "Berlin Cultural Foundation",
      area: "25,000 sq ft",
      description: "Multifunctional cultural hub featuring a library, theater, and exhibition spaces.",
      challenge: "Creating flexible spaces that could accommodate diverse cultural activities while maintaining acoustic separation.",
      solution: "We designed modular spaces with movable walls and advanced acoustic systems to provide maximum flexibility.",
      mainImage: "https://images.pexels.com/photos/158571/architecture-about-building-modern-158571.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      gallery: [
        "https://images.pexels.com/photos/261327/pexels-photo-261327.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        "https://images.pexels.com/photos/2119713/pexels-photo-2119713.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        "https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
      ]
    },
    '5': {
      id: 5,
      title: "Meridian Offices",
      category: "Commercial",
      location: "New York",
      year: "2022",
      client: "Meridian Corp",
      area: "35,000 sq ft",
      description: "LEED Platinum certified office complex with innovative workspace solutions.",
      challenge: "Designing a healthy, productive workspace that promotes collaboration while reducing environmental impact.",
      solution: "We incorporated biophilic design, natural lighting, and advanced HVAC systems to create an optimal work environment.",
      mainImage: "https://images.pexels.com/photos/1579253/pexels-photo-1579253.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      gallery: [
        "https://images.pexels.com/photos/158571/architecture-about-building-modern-158571.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        "https://images.pexels.com/photos/261327/pexels-photo-261327.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        "https://images.pexels.com/photos/2119713/pexels-photo-2119713.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
      ]
    }
  };

  const project = projects[id || '1'];

  const handleBackToProjects = () => {
    // Navigate to home page first
    navigate('/');
    
    // Wait for navigation to complete, then scroll to projects section
    setTimeout(() => {
      const projectsSection = document.getElementById('projects');
      if (projectsSection) {
        projectsSection.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }
    }, 100);
  };

  return (
    <div className="pt-20">
      <section className="section-padding">
        <div className="container-custom">
          <FadeInSection>
            <button 
              onClick={handleBackToProjects}
              className="inline-flex items-center text-royal-blue dark:text-blue-300 hover:underline mb-8"
            >
              <ArrowLeft size={20} className="mr-2" /> Back to Featured Projects
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="sticky top-24"
                >
                  <div className="rounded-2xl overflow-hidden shadow-xl mb-6">
                    <img 
                      src={project.mainImage} 
                      alt={project.title}
                      className="w-full h-auto"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    {project.gallery.map((image, index) => (
                      <motion.div
                        key={index}
                        whileHover={{ scale: 1.05 }}
                        className="rounded-xl overflow-hidden shadow-lg cursor-pointer"
                      >
                        <img 
                          src={image} 
                          alt={`${project.title} gallery ${index + 1}`}
                          className="w-full h-32 object-cover"
                        />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>

              <div>
                <FadeInSection delay={0.2}>
                  <span className="bg-royal-blue/10 text-royal-blue dark:bg-royal-blue/20 dark:text-blue-300 px-4 py-1.5 rounded-full text-sm font-medium">
                    {project.category}
                  </span>
                  <h1 className="heading-lg mt-4 mb-6">{project.title}</h1>

                  <div className="grid grid-cols-2 gap-6 mb-8">
                    <div className="flex items-center">
                      <MapPin size={20} className="text-royal-blue mr-2" />
                      <span className="text-gray-600 dark:text-gray-300">{project.location}</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar size={20} className="text-royal-blue mr-2" />
                      <span className="text-gray-600 dark:text-gray-300">{project.year}</span>
                    </div>
                    <div className="flex items-center">
                      <Building2 size={20} className="text-royal-blue mr-2" />
                      <span className="text-gray-600 dark:text-gray-300">{project.area}</span>
                    </div>
                  </div>

                  <div className="prose dark:prose-invert max-w-none">
                    <h2 className="heading-sm mb-4">Project Overview</h2>
                    <p className="text-gray-600 dark:text-gray-300 mb-6">{project.description}</p>

                    <h2 className="heading-sm mb-4">The Challenge</h2>
                    <p className="text-gray-600 dark:text-gray-300 mb-6">{project.challenge}</p>

                    <h2 className="heading-sm mb-4">Our Solution</h2>
                    <p className="text-gray-600 dark:text-gray-300">{project.solution}</p>
                  </div>
                </FadeInSection>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetails;