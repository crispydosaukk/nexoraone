import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/app/components/HeroSection';
import ProblemSection from '@/app/components/ProblemSection';
import FeaturesSection from '@/app/components/FeaturesSection';
import ROISection from '@/app/components/ROISection';
import WhyNexoraSection from '@/app/components/WhyNexoraSection';
import CTASection from '@/app/components/CTASection';

export default function LandingPage() {
  return (
    <main className="overflow-x-hidden">
      <Header />
      <HeroSection />
      <ProblemSection />
      <FeaturesSection />
      <ROISection />
      <WhyNexoraSection />
      <CTASection />
      <Footer />
    </main>
  );
}