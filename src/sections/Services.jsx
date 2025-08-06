import React from 'react';
import Card from '../components/Card';


// Services Section
const Services = () => {
  const services = [
    { title: "iPhone Repairs", description: "Screen replacements, battery issues, charging ports, and more. Most done in 10-20 minutes." },
    { title: "iPad & Tablet Repairs", description: "Cracked screens, software problems, and hardware failures. Usually repaired within 24-48 hours." },
    { title: "Samsung & Android", description: "We fix most makes and models of Android phones. Contact us for a quote." },
    { title: "Laptops & Computers", description: "Screen repairs, hardware upgrades, virus removal, and general servicing for PCs and Macs." },
    { title: "Gaming Consoles", description: "Repairs for PlayStation, Xbox, and Nintendo consoles. HDMI port, disk drive issues, etc." },
    { title: "Drones & Other Tech", description: "We also repair a wide range of other electronic devices. Bring it in for a free diagnosis." },
  ];

  return (
    <section id="services" className="py-20 bg-gray-100 dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">Our Services</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mt-2">Expert repairs for all your devices.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index}>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{service.title}</h3>
                <p className="text-gray-600 dark:text-gray-300">{service.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;