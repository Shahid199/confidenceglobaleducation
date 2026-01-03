import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import HeroSection from '@/components/home/HeroSection.jsx';
import CountryFlags from '@/components/home/CountryFlags.jsx';
import ConfidencePrograms from '@/components/home/ConfidencePrograms.jsx';
import FounderSpeech from '@/components/home/FounderSpeech.jsx';
import MissionVision from '@/components/home/MissionVision.jsx';
import ServicesSection from '@/components/home/ServicesSection.jsx';
import SuccessStories from '@/components/home/SuccessStories.jsx';
import AllServices from '@/components/home/AllServices.jsx';
import SuccessStats from '@/components/home/SuccessStats.jsx';
import FAQSection from '@/components/home/FAQSection.jsx';
import QueryBox from '@/components/home/QueryBox.jsx';
import MapSection from '@/components/home/MapSection.jsx';
import ContactSection from '@/components/home/ContactSection.jsx';
import Footer from '@/components/home/Footer.jsx';
import Navbar from '@/components/home/Navbar.jsx';

export default function Home() {
    //  return <h1>Home Page</h1>;
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Navbar scrollY={scrollY} />
      <CountryFlags />
    <HeroSection />
      <ConfidencePrograms />
      <FounderSpeech />
      <MissionVision />
      <ServicesSection />
      <SuccessStories />
      <AllServices />
      <SuccessStats />
      <FAQSection />
      <QueryBox />
      <MapSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

