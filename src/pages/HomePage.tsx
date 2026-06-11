import React, { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Navbar from "../components/Navbar";
import Hero from "../components/sections/Hero";
import Manifesto from "../components/sections/Manifesto";
import FeaturedProjects from "../components/sections/FeaturedProjects";
import Footer from "../components/Footer";
import Preloader from "../components/ui/Preloader"; // Import the preloader

const HomePage: React.FC = () => {
  // State to control when the preloader finishes
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {/* AnimatePresence allows the Preloader to finish its exit animation 
        (sliding up) before it is actually removed from the DOM.
      */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <Preloader key="preloader" onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>
      
      {/* We keep the main content behind the preloader so it can render and load images */}
      <div className="min-h-screen bg-studio-white">
        <Navbar />
        <main>
          <Hero />
          <Manifesto />
          <FeaturedProjects />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default HomePage;