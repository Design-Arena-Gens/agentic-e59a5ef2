import Hero from '@/components/Hero';
import Features from '@/components/Features';
import About from '@/components/About';
import EarlyAccess from '@/components/EarlyAccess';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Features />
      <About />
      <EarlyAccess />
      <FinalCTA />
      <Footer />
    </main>
  );
}
