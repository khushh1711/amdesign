import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Phone, MapPin } from 'lucide-react';
import FadeInSection from '../ui/FadeInSection';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, would handle form submission here
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
    // Show success message (in a real app)
  };
  
  const contactInfo = [
    {
      icon: <Mail size={24} />,
      title: "Email Us",
      info: "info@amdesignstudio.com",
      link: "mailto:info@amdesignstudio.com"
    },
    {
      icon: <Phone size={24} />,
      title: "Call Us",
      info: "+1 (234) 567-8901",
      link: "tel:+12345678901"
    },
    {
      icon: <MapPin size={24} />,
      title: "Visit Us",
      info: "123 Design Avenue, New York, NY 10001",
      link: "https://maps.google.com"
    }
  ];

  return (
    <section id="contact" className="section-padding bg-off-white dark:bg-gray-800">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <FadeInSection>
            <div className="text-royal-blue dark:text-blue-300 font-medium mb-3">Get In Touch</div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-outfit font-bold leading-tight mb-6">Let's Discuss Your Project</h2>
            <p className="text-gray-600 dark:text-gray-300 text-base md:text-lg">
              Ready to transform your vision into reality? Contact us to schedule a consultation 
              with our expert team and take the first step towards your dream space.
            </p>
          </FadeInSection>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Contact Form - 3 columns */}
          <FadeInSection direction="right" className="lg:col-span-3">
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-6 md:p-8">
              <h3 className="text-xl md:text-2xl font-outfit font-semibold mb-6">Send Us a Message</h3>
              
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-4 md:mb-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-royal-blue focus:border-transparent transition-colors"
                      required
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-royal-blue focus:border-transparent transition-colors"
                      required
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-4 md:mb-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-royal-blue focus:border-transparent transition-colors"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Subject *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-royal-blue focus:border-transparent transition-colors"
                      required
                    >
                      <option value="" disabled>Select a subject</option>
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Project Consultation">Project Consultation</option>
                      <option value="Career Opportunities">Career Opportunities</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
                
                <div className="mb-6">
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Your Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-royal-blue focus:border-transparent transition-colors"
                    required
                  ></textarea>
                </div>
                
                <motion.button
                  type="submit"
                  className="btn-primary w-full md:w-auto justify-center"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Send Message <Send size={18} />
                </motion.button>
              </form>
            </div>
          </FadeInSection>
          
          {/* Contact Info and Map - 2 columns */}
          <FadeInSection direction="left" className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl overflow-hidden h-full flex flex-col">
              {/* Contact Info */}
              <div className="p-6 md:p-8">
                <h3 className="text-xl md:text-2xl font-outfit font-semibold mb-6">Contact Information</h3>
                
                <div className="space-y-6">
                  {contactInfo.map((item, index) => (
                    <div key={index} className="flex items-start">
                      <div className="bg-royal-blue/10 dark:bg-royal-blue/20 rounded-full p-3 mr-4 flex-shrink-0">
                        <div className="text-royal-blue dark:text-blue-300">
                          {item.icon}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white mb-1">{item.title}</h4>
                        <a 
                          href={item.link} 
                          className="text-gray-600 dark:text-gray-300 hover:text-royal-blue dark:hover:text-blue-300 transition-colors text-sm md:text-base"
                        >
                          {item.info}
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Map */}
              <div className="flex-grow min-h-[200px] md:min-h-[250px]">
                <div className="h-full w-full bg-gray-200 dark:bg-gray-700">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.9641147792618!2d72.52078037491198!3d23.025089779171992!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e9bf07c56a12f%3A0x28f9238f66bc0c14!2sSANTORINI%20SQUARE!5e0!3m2!1sen!2sin!4v1749420061732!5m2!1sen!2sin"
                    width="100%" 
                    height="100%" 
                    style={{ border: 0, minHeight: '200px', height: '100%' }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="A & M Design Studio Location"
                  ></iframe>
                </div>
              </div>
            </div>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
};

export default Contact;