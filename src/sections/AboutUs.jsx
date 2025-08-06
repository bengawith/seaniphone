import React from 'react';
import { Star } from 'lucide-react';

// About Us Section
const AboutUs = () => {
    const team = [
        { name: 'Sean', role: 'Owner & Lead Technician' },
        { name: 'Will', role: 'Expert Technician' },
        { name: 'Tony', role: 'Customer Service & Repairs' },
        { name: 'Andy', role: 'Technician' },
    ];
    
    const freeServices = [
        "Show you the basics of your iPhone",
        "Reset your iPhone back to factory settings",
        "Dry out water damaged iPhones",
        "Help fix software issues",
        "Clean out charge ports",
        "Cutting SIM cards to size"
    ];

    return (
        <section id="about" className="py-20 bg-gray-100 dark:bg-gray-900">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-5 gap-12 items-start">
                    <div className="lg:col-span-3">
                        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">Your Local Tech Experts in Wallasey</h2>
                        <p className="text-gray-600 dark:text-gray-300 mb-4">
                            Sean's iPhone Repairs is a family-run business on Mill Lane, Wallasey, with over 9 years of dedicated experience. While we specialise in iPhone and iPad repairs, there's not much we haven't seen or fixed. Our expertise extends to most other makes and models of phones, tablets, consoles, and even laptop screens.
                        </p>
                        <p className="text-gray-600 dark:text-gray-300 mb-4">
                            We understand how stressful it is to be without your device. That's why most of our repairs are done right in front of you while you wait, typically taking just 10-20 minutes. For those who can't wait, we also offer a convenient drop-off and pick-up-later service.
                        </p>
                         <p className="text-gray-600 dark:text-gray-300 mb-6">
                            Our philosophy is simple: provide professional, high-quality service at competitive prices without jeopardising quality. We have a "no fix, no fee" policy and we don't charge just to look at your device. Our commitment to excellent customer service is reflected in our 500+ reviews on Facebook and Google.
                        </p>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Our FREE Services</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                            {freeServices.map(service => (
                                <div key={service} className="flex items-center bg-white dark:bg-gray-800 p-3 rounded-lg shadow">
                                    <Star className="w-5 h-5 mr-3 text-green-500 flex-shrink-0"/>
                                    <span className="text-gray-700 dark:text-gray-200">{service}</span>
                                </div>
                            ))}
                        </div>
                        <div className="flex space-x-4">
                            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 font-semibold">Facebook Reviews</a>
                            <a href="https://www.google.com/maps" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 font-semibold">Google Reviews</a>
                        </div>
                    </div>
                    <div className="lg:col-span-2">
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 text-center">Meet the Team</h3>
                            <div className="space-y-4">
                                {team.map(member => (
                                    <div key={member.name} className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg text-center">
                                        <p className="font-bold text-lg text-gray-900 dark:text-white">{member.name}</p>
                                        <p className="text-blue-600 dark:text-blue-400">{member.role}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                         <div className="mt-8 text-center bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Customer Testimonials</h3>
                            <div className="flex justify-center items-center mb-2 text-yellow-400">
                                <Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" />
                            </div>
                            <p className="text-lg text-gray-600 dark:text-gray-400 italic max-w-3xl mx-auto">
                                "Outstanding amazing service, keep going, totally recommend. Fixed my phone in minutes and didn't overcharge. Honest and reliable."
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutUs;