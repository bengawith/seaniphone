import React from 'react';
import { Phone } from 'lucide-react';
import Button from '../components/Button';


// Hero Section
const Hero = () => (
  <section className="bg-gray-800 text-white py-20 sm:py-32">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold !leading-tight tracking-tight mb-4">
        Fast, Reliable Phone & Tech Repairs
      </h1>
      <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto mb-8">
        Most repairs done while you wait! No fix, no fee. We repair iPhones, iPads, Samsung, Laptops, Consoles and more.
      </p>
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
        <Button onClick={() => window.location.href = '#contact'}>Get a Free Quote</Button>
        <a href="tel:01516390562" className="flex items-center space-x-2 text-lg font-semibold text-blue-300 hover:text-blue-400 transition-colors">
          <Phone size={20} />
          <span>Call Us: 0151-639-0562</span>
        </a>
      </div>
    </div>
  </section>
);

export default Hero;