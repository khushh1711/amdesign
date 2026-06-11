import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface SlideData {
  id: number;
  image: string;
  tag: string;
  title: string;
}

// Reverted back to the original premium images
const slides: SlideData[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2940&auto=format&fit=crop",
    tag: "URBAN RESIDENCE",
    title: "Modern minimalism\ncrafted with precision.",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2906&auto=format&fit=crop",
    tag: "THOMAS HOUSE",
    title: "Repurposing history\nfor modern living.",
  },
];

const Hero: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [imagesLoaded, setImagesLoaded] = useState<boolean>(false);

  // 1. Preload ALL images perfectly using Promises so there is zero delay
  useEffect(() => {
    const loadImages = async () => {
      const promises = slides.map((slide) => {
        return new Promise((resolve) => {
          const img = new Image();
          img.src = slide.image;
          img.onload = resolve;
          img.onerror = resolve; // Continue even if one fails
        });
      });
      await Promise.all(promises);
      setImagesLoaded(true);
    };
    loadImages();
  }, []);

  // 2. Handle the automatic slide transition
  useEffect(() => {
    if (!imagesLoaded) return;
    
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 6000); 
    
    return () => clearInterval(timer);
  }, [imagesLoaded]);

  
  return (
    <header className="relative w-full h-svh bg-studio-black overflow-hidden flex items-end">
      
      {/* BACKGROUND IMAGE CROSSFADE */}
      <AnimatePresence>
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full"
        >
          <img
            src={slides[currentIndex].image}
            alt={slides[currentIndex].tag}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-studio-black/90 via-studio-black/20 to-studio-black/40" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-8 md:px-16 pb-24 md:pb-32 min-h-[250px] flex flex-col justify-end">
        
        {/* TEXT ANIMATION BLOCK */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col"
          >
            <p className="text-studio-white/80 text-[10px] tracking-editorial uppercase mb-6">
              {slides[currentIndex].tag} • 2026
            </p>
            <h1 className="text-studio-white text-5xl md:text-7xl lg:text-[5.5rem] font-light tracking-tight-heading leading-[1.05] whitespace-pre-line">
              {slides[currentIndex].title}
            </h1>
          </motion.div>
        </AnimatePresence>
        
        {/* PROGRESS INDICATORS */}
        <div className="absolute bottom-12 left-8 md:left-16 flex space-x-4">
          {slides.map((_, index) => (
            <div key={index} className="w-16 h-[1px] bg-studio-white/30 overflow-hidden relative">
              {currentIndex === index && (
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "0%" }}
                  transition={{ duration: 6, ease: "linear" }}
                  className="absolute inset-0 bg-studio-white"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Hero;