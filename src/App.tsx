import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage";
import CategoryPage from "./pages/CategoryPage";
import ProjectPage from "./pages/ProjectsPage"; 
import ExpertisePage from "./pages/ExpertisePage"; 
import TestimonialsPage from "./pages/TestimonialsPage";
import ContactPage from "./pages/ContactPage";
import CivilPage from "./pages/CivilPage"; // <-- IMPORT THE NEW PAGE HERE
import CivilProjectPage from "./pages/CivilProjectPage";

import CustomCursor from "./components/ui/CustomCursor"; 
import Loader from "./components/ui/Preloader";
import AboutPage from "./pages/AboutPage";

const App: React.FC = () => {
  return (
    <Router>
      <Loader />
      <CustomCursor /> 
      
      <Routes>
        <Route path="/" element={<HomePage />} />
        
        {/* PUT THE CUSTOM CIVIL ROUTE FIRST */}
        <Route path="/projects/civil-pmc" element={<CivilPage />} />
        
        {/* Generic route for Residential, Commercial, Hospitality */}
        <Route path="/projects/:categoryId" element={<CategoryPage />} />
        
        <Route path="/project/:projectId" element={<ProjectPage />} />
        <Route path="/civil-project/:projectId" element={<CivilProjectPage />} />
        <Route path="/expertise" element={<ExpertisePage />} /> 
        <Route path="/about" element={<AboutPage />} /> 
        <Route path="/testimonials" element={<TestimonialsPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </Router>
  );
};

export default App;