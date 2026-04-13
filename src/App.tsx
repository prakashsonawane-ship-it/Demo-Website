
import { motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import ProcessSection from './components/ProcessSection';
import GallerySection from './components/GallerySection';
import StatsSection from './components/StatsSection';
import AboutSection from './components/AboutSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import FloatingParticles from './components/FloatingParticles';

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 via-blue-400 to-orange-400 origin-left z-[100]"
      style={{ scaleX }}
    />
  );
}

export default function App() {
  return (
    <div className="bg-gray-950 min-h-screen relative overflow-x-hidden">
      {/* Scroll progress bar */}
      <ScrollProgress />

      {/* Ambient floating particles */}
      <FloatingParticles />

      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main>
        {/* Hero with 3D Canvas */}
        <HeroSection />

        {/* Services */}
        <ServicesSection />

        {/* Stats */}
        <StatsSection />

        {/* Process */}
        <ProcessSection />

        {/* Gallery */}
        <GallerySection />

        {/* About */}
        <AboutSection />

        {/* Testimonials */}
        <TestimonialsSection />

        {/* Contact */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
