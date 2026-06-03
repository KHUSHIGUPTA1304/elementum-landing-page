import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutProcess from './components/AboutProcess';
import Offers from './components/Offers';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-zinc-950 font-sans antialiased selection:bg-[#e2f1e8] selection:text-[#1b4332] scroll-smooth">
      {/* Navigation Header */}
      <Navbar />

      {/* Main Sections */}
      <main>
        {/* Hero Section */}
        <Hero />

        {/* About / Process Section */}
        <AboutProcess />

        {/* Offers Section */}
        <Offers />

        {/* Testimonials Section */}
        <Testimonials />

        {/* FAQ Section */}
        <FAQ />

        {/* Newsletter Section */}
        <Newsletter />
      </main>

      {/* Footer Section */}
      <Footer />
    </div>
  );
}
