import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const ContactPage: React.FC = () => {
  const [buttonText, setButtonText] = useState("Submit Inquiry");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setButtonText("Sending...");

    const formData = new FormData(event.currentTarget);
    
    // SECURE FIX: Pulls the access key dynamically from your hidden .env file
    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "";
    formData.append("access_key", accessKey);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setButtonText("Inquiry Received");
        (event.target as HTMLFormElement).reset(); 
      } else {
        console.error("Web3Forms Error Data:", data);
        setButtonText("Error. Please try again.");
      }
    } catch (error) {
      console.error("Submission Network Error:", error);
      setButtonText("Error. Please try again.");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => {
        setButtonText("Submit Inquiry");
      }, 3000);
    }
  };

  return (
    <div className="min-h-screen bg-studio-white selection:bg-studio-black selection:text-studio-white">
      <Navbar forceSolid={true} />

      <main className="pt-32 md:pt-48 pb-24 md:pb-40">
        
        {/* HERO */}
        <header className="w-full px-8 md:px-16 mb-24">
          <div className="max-w-[1440px] mx-auto">
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="text-[10px] tracking-[0.3em] uppercase text-studio-gray-dark mb-8 md:mb-12"
            >
              Inquiries
            </motion.p>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl md:text-7xl lg:text-[7.5rem] font-light tracking-tighter leading-[0.9] text-studio-black"
            >
              Initiate a dialogue.
            </motion.h1>
          </div>
        </header>

        {/* SPLIT LAYOUT: Reordered for maximum conversion */}
        <section className="w-full px-8 md:px-16">
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-24 pt-16 border-t border-studio-black/10">
            
            {/* LEFT: The Structural Contact Hub */}
            <div className="md:col-span-5 flex flex-col">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
                className="flex flex-col"
              >
                
                {/* 1. DIRECT LINES (The Primary Action) */}
                <div className="mb-12 pb-12 border-b border-studio-black/10">
                  <h3 className="text-[10px] tracking-editorial uppercase text-studio-gray-dark mb-6">
                    Direct Lines
                  </h3>
                  <div className="flex flex-col space-y-4">
                    <a href="tel:+919212348565" className="text-3xl md:text-4xl font-light tracking-tight text-studio-black hover:opacity-60 transition-opacity">
                      +91 92123 48565
                    </a>
                    {/* Replace with the second actual number if they have one */}
                    <a href="tel:+919876543211" className="text-3xl md:text-4xl font-light tracking-tight text-studio-black hover:opacity-60 transition-opacity">
                      +91 98765 43211
                    </a>
                  </div>
                </div>

                {/* 2. DIGITAL CORRESPONDENCE */}
                <div className="mb-12 pb-12 border-b border-studio-black/10">
                  <h3 className="text-[10px] tracking-editorial uppercase text-studio-gray-dark mb-6">
                    Digital Correspondence
                  </h3>
                  <a href="mailto:hello@amdesign.com" className="text-xl md:text-2xl font-light text-studio-black hover:opacity-60 transition-opacity">
                    work@amdesign.com
                  </a>
                </div>

                {/* 3. THE STUDIO (Deprioritized to the bottom) */}
                <div>
                  <h3 className="text-[10px] tracking-editorial uppercase text-studio-gray-dark mb-6">
                    The Studio
                  </h3>
                  <p className="text-sm font-light text-studio-gray-dark leading-loose">
                    610 Santorini Square.<br />
                    Satellite Rd, opp. Star Bazaar,<br />
                    Ahmedabad, Gujarat 380015
                  </p>
                </div>

              </motion.div>
            </div>

            {/* RIGHT: The Live Web3Forms Integration */}
            <div className="md:col-span-7">
              <motion.form 
                onSubmit={onSubmit}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.4 }}
                className="flex flex-col space-y-12"
              >
                <div className="flex flex-col">
                  <label htmlFor="name" className="text-[10px] tracking-editorial uppercase text-studio-gray-dark mb-2">Full Name</label>
                  <input type="text" id="name" name="name" required className="w-full bg-transparent border-b border-studio-black/20 py-4 text-xl font-light text-studio-black focus:outline-none focus:border-studio-black transition-colors rounded-none" />
                </div>
                
                <div className="flex flex-col">
                  <label htmlFor="email" className="text-[10px] tracking-editorial uppercase text-studio-gray-dark mb-2">Email Address</label>
                  <input type="email" id="email" name="email" required className="w-full bg-transparent border-b border-studio-black/20 py-4 text-xl font-light text-studio-black focus:outline-none focus:border-studio-black transition-colors rounded-none" />
                </div>

                <div className="flex flex-col">
                  <label htmlFor="message" className="text-[10px] tracking-editorial uppercase text-studio-gray-dark mb-2">Project Details</label>
                  <textarea id="message" name="message" required rows={4} className="w-full bg-transparent border-b border-studio-black/20 py-4 text-xl font-light text-studio-black focus:outline-none focus:border-studio-black transition-colors resize-none rounded-none" />
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="group self-start mt-8 flex items-center space-x-4 pb-2 border-b border-studio-black disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="text-[10px] tracking-[0.3em] uppercase text-studio-black">
                    {buttonText}
                  </span>
                  {!isSubmitting && (
                    <span className="transform transition-transform duration-400 group-hover:translate-x-2">→</span>
                  )}
                </button>
              </motion.form>
            </div>

          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
};

export default ContactPage;