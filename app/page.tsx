import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Work from '@/components/Work';
import Services from '@/components/Services';
import WhyArturo from '@/components/WhyArturo';
import BlogTeaser from '@/components/BlogTeaser';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="studio">
      <Header />
      <main className="wrap">
        <Hero />
        <Work />
        <WhyArturo />
        <Services />
      </main>
      <BlogTeaser />
      <Footer />
    </div>
  );
}
