import Header from './components/Header';
import Hero from './sections/Hero';
import Services from './sections/Services';
import Pricing from './sections/Pricing';
import AboutUs from './sections/AboutUs';
import Contact from './sections/Contact';
import Footer from './components/Footer';



// Main App Component
export default function App() {
  return (
    <div className="bg-white dark:bg-gray-900">
      <Header />
      <main>
        <Hero />
        <Services />
        <Pricing />
        <AboutUs />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
