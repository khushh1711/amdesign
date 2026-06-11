import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Loader: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Lock the user's scrolling while the loading screen is active
    document.body.style.overflow = "hidden";
    
    // Keep the loading screen on for exactly 2.5 seconds, then remove it
    const timer = setTimeout(() => {
      setIsLoading(false);
      document.body.style.overflow = "auto";
    }, 2500);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          // This creates the expensive "slide up and fade out" theatrical curtain effect
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[99999] bg-studio-black flex items-center justify-center"
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="flex items-center group"
          >
            {/* 1. The Graphical Logo (Light version because background is pure black) */}
            <div className="shrink-0">
              <img 
                src="/logo/light-logo-removebg-2.png" 
                alt="Design Studio Mark" 
                className="h-16 md:h-20 lg:h-24 w-auto object-contain"
              />
            </div>

            {/* 2. The Dedicated Razor-Thin Divider */}
            <div className="h-10 md:h-14 w-[1px] bg-studio-white opacity-20 mx-5 md:mx-8"></div>

            {/* 3. The Scaled Typographic Logo */}
            <div className="flex flex-col justify-center text-studio-white">
              <span className="text-3xl md:text-4xl lg:text-5xl tracking-[0.2em] font-light leading-none mb-2">
                A&M
              </span>
              <span className="text-[10px] md:text-[11px] lg:text-[12px] tracking-[0.4em] uppercase opacity-70 leading-none">
                Design Studio
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Loader;