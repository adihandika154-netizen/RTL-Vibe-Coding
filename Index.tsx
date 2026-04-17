import React from 'react';
import HeroSection from '@/components/HeroSection';
import BrandGrid from '@/components/BrandGrid';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';

const Index: React.FC = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <BrandGrid />
      <Footer />
    </div>
  );
};

export default Index;
