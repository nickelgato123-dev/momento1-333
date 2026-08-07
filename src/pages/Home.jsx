import { Header } from '../components/Header';
import { HeroSection } from '../components/HeroSection';
import { NewsSection } from '../components/NewsSection';
import { Footer } from '../components/Footer';

export function Home() {
  return (
    <div className="page-layout">
      <Header />
      <main className="main-content">
        <HeroSection />
        <NewsSection />
      </main>
      <Footer />
    </div>
  );
}