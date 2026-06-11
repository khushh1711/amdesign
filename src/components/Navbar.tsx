import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  forceSolid?: boolean;
}

interface NavLinkProps {
  to: string;
  children: React.ReactNode;
  onClick?: () => void;
}

const NavLink: React.FC<NavLinkProps> = ({ to, children, onClick }) => (
  <Link
    to={to}
    onClick={onClick}
    // Scaled up size and massively increased tracking to create luxury width
    className="text-xs lg:text-sm tracking-[0.2em] uppercase font-medium hover:opacity-60 transition-opacity duration-400"
  >
    {children}
  </Link>
);

const DropdownLink: React.FC<NavLinkProps> = ({ to, children, onClick }) => (
  <Link
    to={to}
    onClick={onClick}
    className="block text-[11px] tracking-widest uppercase py-3 px-8 hover:bg-studio-gray-light/20 hover:pl-10 transition-all duration-400 ease-smooth text-studio-gray-dark"
  >
    {children}
  </Link>
);

const MobileLink: React.FC<NavLinkProps> = ({ to, children, onClick }) => (
  <Link
    to={to}
    onClick={onClick}
    className="block text-4xl md:text-6xl font-light tracking-tight-heading text-studio-white hover:opacity-60 transition-opacity duration-400 py-2"
  >
    {children}
  </Link>
);

const MobileSubLink: React.FC<NavLinkProps> = ({ to, children, onClick }) => (
  <Link
    to={to}
    onClick={onClick}
    className="block text-lg font-light tracking-wide text-studio-white/60 hover:text-studio-white transition-colors duration-400 py-1"
  >
    {children}
  </Link>
);

const Navbar: React.FC<NavbarProps> = ({ forceSolid = false }) => {
  const [isScrolled, setIsScrolled] = useState<boolean>(forceSolid);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const location = useLocation();

  useEffect(() => {
    if (forceSolid) {
      setIsScrolled(true);
      return;
    }
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [forceSolid, location.pathname]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => { document.body.style.overflow = "auto"; };
  }, [isMobileMenuOpen]);

  // THE LUXURY LOGO LOGIC: 
  // We determine exactly when the logo needs to be dark so it is always visible.
  const useDarkLogo = (isScrolled || forceSolid) && !isMobileMenuOpen;

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-800 ease-cinema ${
          isScrolled || isMobileMenuOpen
            ? "glass-nav py-5 text-studio-black"
            : "bg-transparent py-8 text-studio-white"
        } ${isMobileMenuOpen ? "!bg-studio-black !border-none !text-studio-white" : ""}`}
      >
        <div className="max-w-[1440px] mx-auto px-8 md:px-16 flex justify-between items-center">
          
          {/* --- THE MASSIVE, PROUD LOGO BLOCK --- */}
          <Link 
            to="/" 
            className="z-50 relative flex items-center group py-2"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            {/* 1. The Graphical Logo - Restored to the large size you loved */}
            <div className="shrink-0">
              <img 
                src="/logo/light-logo-removebg-2.png" 
                alt="Design Studio Mark" 
                className={`h-12 md:h-16 lg:h-20 w-auto object-contain transition-opacity duration-400 group-hover:opacity-60 ${useDarkLogo ? "block" : "hidden"}`}
              />
              <img 
                src="/logo/light-logo-removebg-2.png" 
                alt="Design Studio Mark" 
                className={`h-12 md:h-16 lg:h-20 w-auto object-contain transition-opacity duration-400 group-hover:opacity-60 ${!useDarkLogo ? "block" : "hidden"}`}
              />
            </div>

            {/* 2. The Dedicated Razor-Thin Divider */}
            <div className="h-8 md:h-12 lg:h-14 w-[1px] bg-current opacity-40 mx-4 md:mx-6 transition-colors duration-400"></div>

            {/* 3. The Scaled Typographic Logo */}
            <div className="flex flex-col justify-center">
              <span className="text-2xl md:text-3xl lg:text-4xl tracking-[0.2em] font-light leading-none mb-1 md:mb-2 group-hover:opacity-70 transition-opacity duration-400">
                A&M
              </span>
              <span className="text-[8px] md:text-[10px] lg:text-[11px] tracking-[0.4em] uppercase opacity-70 leading-none">
                Design Studio
              </span>
            </div>
          </Link>
          {/* ---------------------------------- */}

          {/* --- THE SCALED-UP DESKTOP NAVIGATION --- */}
          {/* Increased space-x to push the words further apart, creating width to balance the logo */}
          <div className="hidden md:flex items-center space-x-10 lg:space-x-16">
            <NavLink to="/expertise">Expertise</NavLink>
            <NavLink to="/about">About</NavLink>

            <div className="relative group">
              {/* This button needs the exact same classes as the NavLink we updated above */}
              <button className="text-xs lg:text-sm tracking-[0.2em] uppercase font-medium hover:opacity-60 transition-opacity duration-400 py-4 cursor-default">
                Projects
              </button>
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-400 ease-cinema transform translate-y-2 group-hover:translate-y-0">
                <div className="bg-studio-white text-studio-black shadow-[0_20px_40px_rgba(0,0,0,0.05)] border border-studio-gray-light/30 min-w-[200px] py-4 flex flex-col">
                  <DropdownLink to="/projects/residential">Residential</DropdownLink>
                  <DropdownLink to="/projects/commercial">Commercial</DropdownLink>
                  <DropdownLink to="/projects/hospitality">Hospitality</DropdownLink>
                  <DropdownLink to="/projects/civil-pmc">Civil & Structural Execution</DropdownLink>
                </div>
              </div>
            </div>

            <NavLink to="/testimonials">Testimonials</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden z-50 relative text-xs tracking-editorial uppercase font-medium"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </nav>

      {/* Cinematic Mobile Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-studio-black flex flex-col justify-center px-8"
          >
            <div className="flex flex-col space-y-6 mt-16">
              <MobileLink to="/expertise" onClick={() => setIsMobileMenuOpen(false)}>Expertise</MobileLink>
              <MobileLink to="/about" onClick={() => setIsMobileMenuOpen(false)}>About</MobileLink>
              
              <div className="py-4 border-y border-studio-white/10 my-4">
                <span className="block text-[10px] tracking-editorial uppercase text-studio-white/40 mb-4">Projects Portfolio</span>
                <div className="flex flex-col space-y-3 pl-4 border-l border-studio-white/20">
                  <MobileSubLink to="/projects/residential" onClick={() => setIsMobileMenuOpen(false)}>Residential</MobileSubLink>
                  <MobileSubLink to="/projects/commercial" onClick={() => setIsMobileMenuOpen(false)}>Commercial</MobileSubLink>
                  <MobileSubLink to="/projects/hospitality" onClick={() => setIsMobileMenuOpen(false)}>Hospitality</MobileSubLink>
                  <MobileSubLink to="/projects/civil-pmc" onClick={() => setIsMobileMenuOpen(false)}>Civil & Structural Execution</MobileSubLink>
                </div>
              </div>

              <MobileLink to="/testimonials" onClick={() => setIsMobileMenuOpen(false)}>Testimonials</MobileLink>
              <MobileLink to="/contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</MobileLink>
            </div>

            <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end border-t border-studio-white/10 pt-6">
              <div className="text-[9px] tracking-editorial uppercase text-studio-white/40">
                The Studio <br/>
                Ahmedabad
              </div>
              <div className="text-[9px] tracking-editorial uppercase text-studio-white/40 text-right">
                hello@amdesign.com
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;