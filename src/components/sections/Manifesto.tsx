import React from "react";
import { motion } from "framer-motion";

const Manifesto: React.FC = () => {
  return (
    <section className="w-full bg-studio-white py-40 md:py-56 px-8 md:px-16 flex items-center justify-center">
      <div className="max-w-[1000px] mx-auto text-center">
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-[10px] tracking-editorial uppercase text-studio-gray-dark mb-12"
        >
          Our Philosophy
        </motion.p>

        <motion.h2 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-3xl md:text-5xl lg:text-6xl font-light tracking-tight-heading leading-[1.2] text-studio-black"
        >
          We don't just design buildings. We shape environments that elevate the human experience, blending timeless minimalism with exact precision.
        </motion.h2>

      </div>
    </section>
  );
};

export default Manifesto;