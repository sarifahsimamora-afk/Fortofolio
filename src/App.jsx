import React from 'react';
import SpaceBackground from './components/SpaceBackground';
import FloatingNavbar from './components/FloatingNavbar';
import HeroSection from './components/HeroSection';
import AboutMeSection from './components/AboutMeSection';
import PortfolioSection from './components/PortfolioSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="relative min-h-screen bg-[#01040a] text-slate-100 selection:bg-[#2c67ed]/40 selection:text-white">
      {/* Dynamic Animated Cosmic Space Background */}
      <SpaceBackground />

      {/* Floating Center Navbar with Blue Glow Effect */}
      <FloatingNavbar />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <HeroSection />
        <AboutMeSection />
        <PortfolioSection />
        <ContactSection />
      </main>

      {/* Cosmic Footer */}
      <Footer />
    </div>
  );
}

export default App;
