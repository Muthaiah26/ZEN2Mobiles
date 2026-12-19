import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import LiveVideoBackground from './components/LiveVideoBackground';
import CursorGlow from './components/CursorGlow';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServiceMarquee from './components/ServiceMarquee';
import MobileSalesSection from './components/MobileSalesSection';
import OnlineServicesSection from './components/OnlineServicesSection';
import ServicesGrid from './components/ServicesGrid';
import PriceEstimator from './components/PriceEstimator';
import RepairTracker from './components/RepairTracker';
import RechargePanel from './components/RechargePanel';
import WhyChooseUs from './components/WhyChooseUs';
import TestimonialsCarousel from './components/TestimonialsCarousel';
import FaqAccordion from './components/FaqAccordion';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('zen2-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
    }
    try {
      localStorage.setItem('zen2-theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen">
        <ScrollProgress />
        <LiveVideoBackground />
        <CursorGlow />
        <Navbar theme={theme} toggleTheme={toggleTheme} />

        <main>
          <Hero />
          <ServiceMarquee />
          <MobileSalesSection />
          <OnlineServicesSection />
          <ServicesGrid />
          <PriceEstimator />
          <RepairTracker />
          <RechargePanel />
          <WhyChooseUs />
          <TestimonialsCarousel />
          <FaqAccordion />
          <ContactSection />
        </main>

        <Footer />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}
