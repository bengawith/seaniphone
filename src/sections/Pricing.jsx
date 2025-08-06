import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';


// Pricing Section with Accordion
const Pricing = () => {
    const [openCategory, setOpenCategory] = useState('iPhone Screens');

    const toggleCategory = (category) => {
        setOpenCategory(openCategory === category ? null : category);
    };

    const priceData = {
        "iPhone Screens": [
            { model: "iPhone 5/5C/5S/SE", price: "£25" },
            { model: "iPhone 6", price: "£30" },
            { model: "iPhone 6 Plus", price: "£35" },
            { model: "iPhone 6S", price: "£35" },
            { model: "iPhone 6S Plus", price: "£40" },
            { model: "iPhone 7", price: "£40" },
            { model: "iPhone 7 Plus", price: "£45" },
            { model: "iPhone 8", price: "£45" },
            { model: "iPhone 8 Plus", price: "£50" },
            { model: "iPhone X (OLED)", price: "£85" },
            { model: "iPhone XS (OLED)", price: "£90" },
            { model: "iPhone XS Max (OLED)", price: "£100" },
            { model: "iPhone XR (LCD)", price: "£75" },
            { model: "iPhone 11 (LCD)", price: "£80" },
            { model: "iPhone 11 Pro (OLED)", price: "£110" },
            { model: "iPhone 11 Pro Max (OLED)", price: "£130" },
        ],
        "iPad Repairs": [
            { model: "iPad 5/6/7/8 Screen", price: "from £65" },
            { model: "iPad Air 1/2 Screen", price: "from £70" },
            { model: "iPad Pro Screen", price: "Call for quote" },
            { model: "Battery Replacement", price: "from £50" },
            { model: "Charging Port", price: "from £45" },
            { model: "Note", price: "Prices vary by model. Please call for an exact quote." },
        ],
        "Water Damage": [
            { model: "Diagnosis & Drying", price: "FREE" },
            { model: "Further Repairs", price: "Quote on inspection" },
            { model: "Important Advice", price: "Turn it off immediately! Don't use rice. Bring it to us ASAP." },
        ],
        "Unlocking": [
            { model: "O2, Vodafone, EE, Three", price: "£25" },
            { model: "Info", price: "Takes 3-16 working days. Contacting your network provider directly may be cheaper or free." },
        ],
        "Business & Schools": [
            { model: "iPad & Laptop Repairs", price: "Special rates available" },
            { model: "Payment Terms", price: "We accept BACS, cheque, and can arrange monthly billing." },
            { model: "Collection Service", price: "Available for schools and businesses." },
        ]
    };

    return (
        <section id="pricing" className="py-20 bg-white dark:bg-gray-800">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">Transparent Pricing</h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400 mt-2">No hidden fees. All prices include parts and labor.</p>
                </div>
                <div className="max-w-4xl mx-auto">
                    {Object.keys(priceData).map(category => (
                        <div key={category} className="mb-4 border-b border-gray-200 dark:border-gray-700">
                            <button
                                onClick={() => toggleCategory(category)}
                                className="w-full flex justify-between items-center py-4 px-5 text-left font-semibold text-lg text-gray-800 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-700"
                            >
                                <span>{category}</span>
                                {openCategory === category ? <ChevronUp /> : <ChevronDown />}
                            </button>
                            {openCategory === category && (
                                <div className="p-5 bg-gray-50 dark:bg-gray-700">
                                    <ul className="space-y-3">
                                        {priceData[category].map((item, index) => (
                                            <li key={index} className="flex justify-between items-center">
                                                <span className="text-gray-700 dark:text-gray-300">{item.model}</span>
                                                <span className="font-bold text-gray-900 dark:text-white">{item.price}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pricing;