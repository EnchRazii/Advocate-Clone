import React, { useState } from 'react';

const TrafficChallanSection = () => {
  const [vehicleNumber, setVehicleNumber] = useState('');

  const handleInputChange = (e) => {
    setVehicleNumber(e.target.value);
  };

  const handleGetDetails = () => {
    // Add your logic to fetch challan details here
    alert(`Fetching details for vehicle number: ${vehicleNumber}`);
  };

  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What Happens If I Don't Pay the Challan?",
      answer: "Failure to pay a challan can lead to increased fines, legal action, and may affect the annual renewal of your vehicle's registration or your driving license.",
    },
    {
      question: "Can I Contest a Traffic Challan?",
      answer: "Yes, you can contest a traffic challan if you believe it was issued unfairly. Contact the issuing authority with evidence to support your case.",
    },
    {
      question: "What is an E-Challan?",
      answer: "An e-Challan is an electronic traffic challan issued for traffic violations, which can be paid online or through authorized platforms.",
    },
    {
      question: "How Can I Avoid Getting Traffic Challans?",
      answer: "Follow traffic rules, maintain your vehicle's documents, and drive responsibly to avoid receiving traffic challans.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
     <>
    <section className="relative bg-gray-50 text-gray-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between mt-20">
        {/* Left Side: Text and Form */}
        <div className="lg:w-1/2 ml-150 ">
          <h2 className="text-4xl font-bold text-indigo-900  ">Check Traffic Challan & Pay Online</h2>
          <p className="text-lg text-gray-700 mb-6">Quick, easy and secure payments for your traffic challan.</p>
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <label className="block text-sm font-medium text-gray-700 mb-2">Enter your vehicle number</label>
            <div className="flex items-center space-x-2">
              <span className="text-gray-500">IND</span>
              <input
                type="text"
                value={vehicleNumber}
                onChange={handleInputChange}
                placeholder="DLXEB89XX"
                className="flex-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <button
              onClick={handleGetDetails}
              className="mt-4 w-full bg-[#FF9B00] text-white py-2 rounded-md hover:bg-indigo-700 transition-colors"
            >
              Get challan details
            </button>
          </div>
        </div>

        {/* Right Side: Car Image */}
        <div className="lg:w-1/2 mt-8 lg:mt-0 flex justify-center lg:justify-end mr-150 ">
          <img
            src="https://www.legalkart.com/frontend/client_base_web/layout-optim/new-car-challans/hero-car.webp"
            alt="Car"
            className="w-full max-w-xs lg:max-w-md -mt-60"
          />
        </div>
      </div>

      {/* Bottom Statistic */}
      <div className="mt-12 text-center bg-gray-100 py-6 rounded-lg">
        <h3 className="text-4xl font-bold text-indigo-900">15,85,490</h3>
        <p className="text-lg text-gray-700">Challans are settled by Legalkart & supported by Millions of Indians</p>
      </div>
    </section>

 <section className="bg-gray-50 text-black py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-8">Pay challan in 3 easy steps</h2>
        <div className="grid grid-cols-3 sm:grid-cols-3 gap-8">
          {/* Step 1: Enter Vehicle Number */}
          <div className="flex flex-col items-center">
            <div className="bg-gray-700 p-4 rounded-lg shadow-lg">
              <img
                src="https://www.legalkart.com/frontend/client_base_web/layout-optim/new-car-challans/big-pay-challan-step1.png"
                alt="Step 1 Phone"
                className="w-full h-auto"
              />
              <div className="mt-4 p-2 bg-white text-gray-800 rounded-md">
                <label className="block text-sm font-medium mb-2">Enter vehicle number</label>
                <div className="flex items-center space-x-2">
                  <span className="text-gray-500">IND</span>
                  <input
                    type="text"
                    value={vehicleNumber}
                    onChange={handleInputChange}
                    placeholder="DLXEB89XX"
                    className="flex-1 p-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <button
                  onClick={handleGetDetails}
                  className="mt-2 w-full bg-indigo-600 text-white py-1 rounded-md hover:bg-indigo-700 transition-colors"
                >
                  Get challan details
                </button>
              </div>
            </div>
            <p className="mt-4 text-center">Enter your vehicle number quickly provide your vehicle details to begin.</p>
          </div>

          {/* Step 2: View Challans */}
          <div className="flex flex-col items-center">
            <div className="bg-gray-700 p-4 rounded-lg shadow-lg">
              <img
                src="https://www.legalkart.com/frontend/client_base_web/layout-optim/new-car-challans/big-pay-challan-step2.png"
                alt="Step 2 Phone"
                className="w-full h-auto"
              />
              <div className="mt-4 p-2 bg-white text-gray-800 rounded-md">
                <p className="text-sm font-medium">Challan #UP38270205312050</p>
                <p className="text-sm">₹5,000 excessive speed</p>
                <p className="text-sm">Issue Date: 22 May 2023, 10:00 AM</p>
                <p className="text-sm">Total: ₹5,000 <span className="text-green-500">✓ paid</span></p>
                <button className="mt-2 w-full bg-gray-200 text-gray-800 py-1 rounded-md">view receipt</button>
              </div>
            </div>
            <p className="mt-4 text-center">View challans for your vehicle. Check all pending challans for your vehicle.</p>
          </div>

          {/* Step 3: Pay Challan */}
          <div className="flex flex-col items-center">
            <div className="bg-gray-700 p-4 rounded-lg shadow-lg">
             
              <div className="mt-4 p-2 bg-white text-gray-800 rounded-md text-center">
                <img
                  src="https://www.legalkart.com/frontend/client_base_web/layout-optim/new-car-challans/big-pay-challan-step3.png"
                  alt="Legalkart Logo"
                  className="mx-auto mb-2"
                />
                <p className="text-lg font-bold">LEGAL<br />KART</p>
                <p className="text-green-500 text-xl">✓</p>
                <p className="text-sm">Challan payment done</p>
                <button className="mt-2 w-full bg-gray-200 text-gray-800 py-1 rounded-md">view receipt</button>
              </div>
            </div>
            <p className="mt-4 text-center">Pay your challans using LEGAL KART. Settle your challans securely and hassle-free.</p>
          </div>
        </div>
      </div>
    </section>


 <section className="bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Points to remember</h2>
        <div className="grid grid-cols-3 sm:grid-cols-3 gap-6">
          {/* Timely Payment Card */}
          <div className="bg-white p-6 rounded-lg shadow-md border border-teal-200">
            <div className="flex items-center justify-center mb-4">
              <img
                src="https://www.legalkart.com/frontend/client_base_web/layout-optim/new-car-challans/lk-payments-icon.svg"
                alt="Timely Payment Icon"
                className="w-12 h-12"
              />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Timely payment</h3>
            <p className="text-gray-600 text-sm">
              It’s important to pay your challans promptly to avoid additional penalties and legal issues.
            </p>
          </div>

          {/* Verify Challan Details Card */}
          <div className="bg-white p-6 rounded-lg shadow-md border border-teal-200">
            <div className="flex items-center justify-center mb-4">
              <img
                src="https://www.legalkart.com/frontend/client_base_web/layout-optim/new-car-challans/lk-approved-icon.svg"
                alt="Verify Challan Details Icon"
                className="w-12 h-12"
              />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Verify challan details</h3>
            <p className="text-gray-600 text-sm">
              Before making a payment, always double-check the challan information to ensure accuracy and avoid disputes later.
            </p>
          </div>

          {/* Keep Receipt Card */}
          <div className="bg-white p-6 rounded-lg shadow-md border border-teal-200">
            <div className="flex items-center justify-center mb-4">
              <img
                src="https://www.legalkart.com/frontend/client_base_web/layout-optim/new-car-challans/lk-bill-icon.svg"
                alt="Keep Receipt Icon"
                className="w-12 h-12"
              />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Keep receipt</h3>
            <p className="text-gray-600 text-sm">
              Always save the payment receipt as proof in case you need to reference it for future verification or legal matters.
            </p>
          </div>
        </div>
      </div>
    </section>


<section className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-indigo-900 mb-8 text-center">Frequently asked questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full text-left p-4 flex justify-between items-center text-indigo-700 font-medium hover:bg-gray-50 focus:outline-none"
              >
                <span>{faq.question}</span>
                <svg
                  className={`w-5 h-5 transform transition-transform ${openIndex === index ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div
                className={`px-4 py-2 text-gray-600 text-sm ${openIndex === index ? 'block' : 'hidden'}`}
              >
                {faq.answer}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    </>
  );
};

export default TrafficChallanSection;