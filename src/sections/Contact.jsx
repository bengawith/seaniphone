import React, { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import Button from '../components/Button';


// Contact Section
const Contact = () => {
  const [formStatus, setFormStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('Your message has been sent successfully!');
    e.target.reset();
    setTimeout(() => setFormStatus(''), 5000);
  };

  return (
    <section id="contact" className="py-20 bg-gray-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold">Get In Touch</h2>
          <p className="text-lg text-gray-400 mt-2">We're here to help. No appointment needed, just call in!</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="bg-gray-800 p-8 rounded-2xl">
            <h3 className="text-2xl font-bold mb-6">Contact Form</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">Name</label>
                <input type="text" id="name" name="name" required className="w-full bg-gray-700 border-gray-600 rounded-lg p-3 focus:ring-blue-500 focus:border-blue-500" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">Email</label>
                <input type="email" id="email" name="email" required className="w-full bg-gray-700 border-gray-600 rounded-lg p-3 focus:ring-blue-500 focus:border-blue-500" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1">Message</label>
                <textarea id="message" name="message" rows="4" required className="w-full bg-gray-700 border-gray-600 rounded-lg p-3 focus:ring-blue-500 focus:border-blue-500"></textarea>
              </div>
              <div>
                <Button type="submit" className="w-full">Send Message</Button>
              </div>
            </form>
            {formStatus && <p className="mt-4 text-center text-green-400">{formStatus}</p>}
          </div>

          <div className="space-y-8">
             <div className="bg-gray-800 p-8 rounded-2xl">
                <h3 className="text-2xl font-bold mb-4">Our Details</h3>
                <div className="space-y-4">
                    <p className="flex items-start"><MapPin className="w-6 h-6 mr-4 mt-1 text-blue-400 flex-shrink-0" /><span>54 Mill Lane, Wallasey, CH44 5UG</span></p>
                    <p className="flex items-center"><Phone className="w-6 h-6 mr-4 text-blue-400" /><span>0151-639-0562 / 07535506734</span></p>
                    <p className="flex items-center"><Mail className="w-6 h-6 mr-4 text-blue-400" /><span>info@seaniphonerepairs.com</span></p>
                </div>
             </div>
             <div className="bg-gray-800 p-8 rounded-2xl">
                <h3 className="text-2xl font-bold mb-4">Opening Hours</h3>
                <p>Monday - Saturday: 9:00 AM - 5:00 PM</p>
                <p>Sunday: Closed</p>
             </div>
             <div className="bg-gray-800 rounded-2xl overflow-hidden h-64">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2377.920531589138!2d-3.061036684157778!3d53.41508298020593!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487b26e0e1a1a1a1%3A0x1a1a1a1a1a1a1a1a!2sSean&#39;s%20iPhone%20Repairs!5e0!3m2!1sen!2suk!4v1628172839443!5m2!1sen!2suk"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    title="Shop Location"
                    referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;