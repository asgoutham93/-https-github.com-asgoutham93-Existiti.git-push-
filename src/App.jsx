import React from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import AboutSection from "./Components/AboutSection";
import GlobalPresence from "./Components/GlobalPresence";
import ServicesSection from "./Components/ServicesSection";
import Services from "./Components/Services";
import IconsSection from "./Components/IconsSection";
import Industries from "./Components/Industries";
import Bussinesmodel from "./Components/Bussinesmodel";
import Valueproposition from "./Components/Valueproposition";
import ContactPage from "./Components/ContactPage";
import Footer from "./Components/Footer";
import Careers from "./Components/Careers";
import FinanceIndustry from "./Components/FinanceIndustry";
import HealthcareIndustry from "./Components/HealthcareIndustry";
import TechnologyIndustry from "./Components/TechnologyIndustry";
import Consulting from "./Components/Consulting";
import Staffing from "./Components/Staffing";
import Support from "./Components/Support";
import ScrollToTop from "./Components/ScrollToTop";

const HomePage = () => (
  <>
  
    <Hero />
    <AboutSection />
    <GlobalPresence />
    <ServicesSection />
    <Services />
    <IconsSection />
    <Industries />
    <Bussinesmodel />
    <Valueproposition />
    <ContactPage />
    
  </>
);

const App = () => {
  return (
    <Router>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="about" element={<AboutSection />} />
        <Route path="services" element={<Services />} />
        <Route path="careers" element={<Careers />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="global-presence" element={<GlobalPresence />} />
        <Route path="industry/finance" element={<FinanceIndustry />} />
        <Route path="industry/healthcare" element={<HealthcareIndustry />} />
        <Route path="industry/technology" element={<TechnologyIndustry />} />
        <Route path="services/consulting" element={<Consulting />} />
        <Route path="services/staffing" element={<Staffing />} />
        <Route path="services/support" element={<Support />} />
      </Routes>
      <Footer />
    </Router>
  );
};

export default App;
