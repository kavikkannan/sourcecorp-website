'use client';

import { useState, useEffect } from 'react';
import HeroSection from '../../components/home/HeroSection';
import PartnersSection from '../../components/home/PartnersSection';
import ImpactSection from '../../components/home/ImpactSection';
import TestimonialsSection from '../../components/home/TestimonialsSection';
import FAQSection from '../../components/home/FAQSection';

export default function Home() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null; // or a loading spinner
  }

  return (
    <div className="min-h-screen bg-white font-sans">
      <main>
        <HeroSection />
       {/* <PartnersSection /> */}
        <ImpactSection />
        <TestimonialsSection />
        <FAQSection />
      </main>
    </div>
  );
}
