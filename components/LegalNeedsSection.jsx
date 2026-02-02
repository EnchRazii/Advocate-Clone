import React from "react";

export default function LegalNeedsSection() {
  return (
    <>
      <section className="flex flex-col md:flex-row items-center justify-between px-8 md:px-16 py-16 bg-gray-50">
        {/* Left Side - Text */}
        <div className="md:w-1/2 mb-8 md:mb-0 -ml-90">
          <p className="text-gray-600 mb-2">Learn more about your legal issue</p>
          <h2 className="text-3xl md:text-4xl font-bold leading-snug text-gray-900">
            Understand, Evaluate <br /> Assess your Legal Needs
          </h2>
        </div>

        {/* Right Side - Image */}
        <div className="md:w-1/2 flex justify-center ml-100 -mt-35">
          <img
            src="https://www.legalkart.com/frontend/client_base_web/layout-optim/about-us-redesign/about-slider.png" 
            alt="Legal Team"
            className="max-w-md w-full h-auto"
          />
        </div>
      </section>
      
      {/* Second Section - About Us */}
       <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left Image */}
          <div className="flex justify-center lg:justify-start">
            <img
              src="https://images.pexels.com/photos/14634929/pexels-photo-14634929.jpeg

" 
              alt="About Sandhya Gupta"
              className="rounded-lg shadow-lg w-60 max-w-md object-cover mr-200 "
            />
          </div>

          {/* Right Text */}
          <div className="-mt-77">
            <h2 className="text-4xl font-bold text-gray-900  ml-100 mb-2">About Us</h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed ml-100">
              <strong>Sandhya Gupta and Associates</strong> is a reputed and
              leading Delhi/NCR based law firm having deep roots in our
              fraternity over more than a decade since 2010 and is engaged in
              serving full range of legal and litigation verticals to our
              esteemed clients internationally. Our founder, Ms. Sandhya Gupta,
              Advocate, has always been inclined to provide single-windowed
              legal and litigation services to our diversified clientele and is
              known for her work-oriented nature.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed ml-100">
              The firm endorses its leading name today on the basis of its loyal
              and satisfied clients. We have served in Matrimonial, Criminal,
              Civil, Bail, Cheque bounce, Service matters, Corporate litigation,
              etc., before Hon’ble Supreme Court of India, Delhi High Court, and
              other district courts/tribunals/forums in Delhi-NCR. Guided by Ms.
              Sandhya Gupta’s leadership, we aspire to build long-term
              relationships with our clients based on honesty, accountability,
              and mutual respect.
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* team section */}

<section className="bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 mb-20">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl font-semibold text-gray-900 mb-8 text-center">Team</h2>
        <div className="grid grid-cols-3 sm:grid-cols-2 lg:grid-cols-3 gap-6 ">
          {/* Card 1: Dr Arvind Singhathiya */}
          <div className="bg-gradient-to-r from-blue-500 to-yellow-500 p-6 rounded-lg shadow-lg border border-gray-200 text-center hover:scale-105 hover:shadow-xl">
            <img
              src="https://www.legalkart.com/frontend/client_base_web/layout-optim/about-us-redesign/arvind.png" // Replace with actual image URL
              alt="Dr Arvind Singhathiya"
              className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
            />
            <h3 className="text-lg font-medium text-gray-900 ">Dr Arvind Singhathiya</h3>
            <p className="text-sm text-gray-600 mb-2">Founder & CEO</p>
            <p className="text-sm text-gray-500 mb-4">
              Arvind is the founder and CEO of LegalKart. Arvind worked as Vice President, Group Corporate Affairs for Essel Group, Executive vice president at ACME solar, Vice President for Public Policy and Legal for Ola Cabs.
            </p>
            <a href="#" className="text-blue-600 text-sm hover:underline">Read More</a>
          </div>

          {/* Card 2: Partha Sen */}
          <div className="bg-gradient-to-r from-blue-500 to-yellow-500 p-6 rounded-lg shadow-lg border border-gray-200 text-center hover:scale-105 hover:shadow-xl">
            <img
              src="https://www.legalkart.com/frontend/client_base_web/layout-optim/about-us-redesign/partho.png" // Replace with actual image URL
              alt="Partha Sen"
              className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
            />
            <h3 className="text-lg font-medium text-gray-900">Partha Sen</h3>
            <p className="text-sm text-gray-600 mb-2">Co-Founder & CTO</p>
            <p className="text-sm text-gray-500 mb-4">
              Partha Sen, Co-Founder and Chief Technology Officer (CTO), leads LegalKart's long-term technology vision, and is responsible for the BCTPL Labs applied research program, university collaboration.
            </p>
            <a href="#" className="text-blue-600 text-sm hover:underline">Read More</a>
          </div>

          {/* Card 3: Deepak Prajapati */}
          <div className="bg-gradient-to-r from-blue-500 to-yellow-500 p-6 rounded-lg shadow-lg border border-gray-200 text-center hover:scale-105 hover:shadow-xl">
            <img
              src="https://www.legalkart.com/frontend/client_base_web/layout-optim/about-us-redesign/deepak.png" // Replace with actual image URL
              alt="Deepak Prajapati"
              className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
            />
            <h3 className="text-lg font-medium text-gray-900">Deepak Prajapati</h3>
            <p className="text-sm text-gray-600 mb-2">Director</p>
            <p className="text-sm text-gray-500 mb-4">
              Deepak is strategic initiatives advisor and director in LegalKart. He is a serial entrepreneur and gold medallist from IIT Bombay. After his graduation from IIT Bombay he worked in Oil and Gas Sector in India and Europe.
            </p>
            <a href="#" className="text-blue-600 text-sm hover:underline">Read More</a>
          </div>
        </div>
      </div>
    </section>



    </>
  );
}
