import React from "react";
import { Link } from "react-router-dom";

const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-studio-black text-studio-white pt-32 pb-8 px-8 md:px-16">
      <div className="max-w-[1440px] mx-auto flex flex-col">

        {/* 1. THE MASSIVE CTA (Device-Intelligent Routing) */}
        <div className="flex flex-col items-start mb-24 md:mb-40 border-b border-studio-white/20 pb-16 md:pb-24">

          {/* --- DESKTOP CTA: Opens Email Client --- */}
          <a href="mailto:hello@amdesign.com" className="hidden md:flex flex-col items-start group w-full">
            <span className="text-[10px] tracking-editorial uppercase text-studio-white/50 mb-8 block">
              Initiate a dialogue
            </span>
            <div className="flex items-center space-x-8 w-full">
              <span className="text-7xl lg:text-[9rem] font-light tracking-tighter text-studio-white group-hover:opacity-70 transition-opacity duration-500 leading-none">
                Let's build it.
              </span>
              <span className="text-6xl lg:text-[7rem] font-light transform transition-transform duration-500 group-hover:translate-x-8 text-studio-white/50 group-hover:text-studio-white">
                &rarr;
              </span>
            </div>
          </a>

          {/* --- MOBILE CTA: Opens Phone Dialer --- */}
          {/* Make sure to replace this with the client's actual mobile number! */}
          <a href="tel:+919876543210" className="flex md:hidden flex-col items-start group w-full">
            <span className="text-[10px] tracking-editorial uppercase text-studio-white/50 mb-6 block">
              Tap to call directly
            </span>
            <div className="flex items-center space-x-4 w-full">
              <span className="text-5xl font-light tracking-tighter text-studio-white group-hover:opacity-70 transition-opacity duration-500 leading-none">
                Let's build it.
              </span>
              <span className="text-4xl font-light transform transition-transform duration-500 group-hover:translate-x-4 text-studio-white/50 group-hover:text-studio-white">
                &rarr;
              </span>
            </div>
          </a>

        </div>

        {/* 2. THE SWISS-STYLE INFO GRID */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-16 mb-24 md:mb-32">
          
          {/* Column 1: The Studio */}
          <div className="flex flex-col space-y-6 md:space-y-8">
            <span className="text-[10px] tracking-editorial uppercase text-studio-white/40 border-b border-studio-white/10 pb-4 w-fit">
              The Studio
            </span>
            <p className="text-sm md:text-base font-light leading-loose text-studio-white/80">
              123 Architecture Blvd.<br />
              Suite 400<br />
              Ahmedabad, Gujarat<br />
              India
            </p>
          </div>

          {/* Column 2: Direct Lines */}
          <div className="flex flex-col space-y-6 md:space-y-8">
            <span className="text-[10px] tracking-editorial uppercase text-studio-white/40 border-b border-studio-white/10 pb-4 w-fit">
              Contact
            </span>
            <div className="flex flex-col space-y-4">
              <a href="mailto:hello@amdesign.com" className="text-sm md:text-base font-light text-studio-white/80 hover:text-studio-white transition-colors">
                hello@amdesign.com
              </a>
              {/* Client's Actual Numbers */}
              <a href="tel:+919876543210" className="text-sm md:text-base font-light tracking-widest text-studio-white/80 hover:text-studio-white transition-colors">
                +91 98765 43210
              </a>
              <a href="tel:+919876543211" className="text-sm md:text-base font-light tracking-widest text-studio-white/80 hover:text-studio-white transition-colors">
                +91 98765 43211
              </a>
            </div>
          </div>

          {/* Column 3: Navigation */}
          <div className="flex flex-col space-y-6 md:space-y-8">
            <span className="text-[10px] tracking-editorial uppercase text-studio-white/40 border-b border-studio-white/10 pb-4 w-fit">
              Navigation
            </span>
            <div className="flex flex-col space-y-4">
              <FooterLink to="/expertise">Expertise</FooterLink>
              <FooterLink to="/about">About</FooterLink>
              <FooterLink to="/projects/residential">Portfolio</FooterLink>
              <FooterLink to="/testimonials">Testimonials</FooterLink>
              <FooterLink to="/contact">Contact</FooterLink>
            </div>
          </div>

          {/* Column 4: Social */}
          <div className="flex flex-col space-y-6 md:space-y-8">
            <span className="text-[10px] tracking-editorial uppercase text-studio-white/40 border-b border-studio-white/10 pb-4 w-fit">
              Social
            </span>
            <div className="flex flex-col space-y-4">
              <a href="#" className="text-sm md:text-base font-light text-studio-white/80 hover:text-studio-white transition-colors">Instagram</a>
              <a href="#" className="text-sm md:text-base font-light text-studio-white/80 hover:text-studio-white transition-colors">LinkedIn</a>
              <a href="#" className="text-sm md:text-base font-light text-studio-white/80 hover:text-studio-white transition-colors">Pinterest</a>
            </div>
          </div>

        </div>

        {/* 3. THE COPYRIGHT BAR */}
        <div className="w-full flex flex-col md:flex-row justify-between items-center text-[9px] tracking-editorial uppercase text-studio-white/30 pt-8 border-t border-studio-white/10">
          <span className="mb-4 md:mb-0">&copy; {new Date().getFullYear()} A&M Design Studio.</span>
          <span>All rights reserved.</span>
        </div>

      </div>
    </footer>
  );
};

// Helper component for super-clean link rendering
const FooterLink = ({ to, children }: { to: string, children: React.ReactNode }) => (
  <Link to={to} className="text-sm md:text-base font-light text-studio-white/80 hover:text-studio-white transition-colors w-fit">
    {children}
  </Link>
);

export default Footer;