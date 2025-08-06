import React from 'react';


// Footer Component
const Footer = () => (
  <footer className="bg-gray-900 text-gray-400">
    <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center">
      <p>&copy; {new Date().getFullYear()} Sean's iPhone Repairs. All Rights Reserved.</p>
      <p className="text-sm mt-1">Website by a happy customer.</p>
    </div>
  </footer>
);

export default Footer;