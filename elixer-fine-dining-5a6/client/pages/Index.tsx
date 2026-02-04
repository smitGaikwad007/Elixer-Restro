import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import MenuSection from '@/components/MenuSection';
import ChefSection from '@/components/ChefSection';
import GallerySection from '@/components/GallerySection';
import TestimonialsSection from '@/components/TestimonialsSection';
import ReservationSection from '@/components/ReservationSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Index() {
  return (
    <div className="min-h-screen bg-charcoal text-ivory overflow-x-hidden">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <MenuSection />
      <ChefSection />
      <GallerySection />
      <TestimonialsSection />
      <ReservationSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
