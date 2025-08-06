import React, { useState } from 'react';
import { Menu, X, Wrench } from 'lucide-react';

// Header Component
const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = [
        { href: '#services', label: 'Services' },
        { href: '#pricing', label: 'Pricing' },
        { href: '#about', label: 'About Us' },
        { href: '#contact', label: 'Contact' },
    ];

    return (
        <header className="bg-gray-900 text-white sticky top-0 z-50 shadow-2xl">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="text-2xl font-bold">
                        <a href="#" className="flex items-center space-x-2">
                            <Wrench className="h-8 w-8 text-blue-400" />
                            <span>Sean's iPhone Repairs</span>
                        </a>
                    </div>
                    <nav className="hidden md:flex items-center space-x-6">
                        {navLinks.map(link => (
                            <a key={link.href} href={link.href} className="text-gray-300 hover:text-white transition-colors duration-300 font-medium">{link.label}</a>
                        ))}
                    </nav>
                    <div className="md:hidden">
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-300 hover:text-white focus:outline-none">
                            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>
            {isMenuOpen && (
                <div className="md:hidden bg-gray-800">
                    <nav className="flex flex-col items-center space-y-4 py-4">
                        {navLinks.map(link => (
                            <a key={link.href} href={link.href} onClick={() => setIsMenuOpen(false)} className="text-gray-300 hover:text-white transition-colors duration-300 font-medium">{link.label}</a>
                        ))}
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Header;