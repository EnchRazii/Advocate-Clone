import React from "react";

const AboutSection = () => {
  return (
    <section className="bg-[#f8f8f8] py-20">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 items-center gap-12">

<div className="bg-gray-50 py-16 ">
  <div className="max-w-4xl mx-auto px-4 text-center">
    
    {/* Heading */}
    <h2 className="text-4xl font-extrabold text-[#0d1b3e] mb-30">
      About Just Law
    </h2>

    {/* Red Double Underline */}
    <div className="mb-10">
      {/* Red line */}
      <div className="w-20 h-[3px] bg-[#FF9B00] mx-auto relative">
        {/* Small white bar moving */}
        <span className="absolute top-0 left-0 h-full w-3 bg-white animate-slide"></span>
      </div>
    </div>

    {/* Description */}
    <p className="text-gray-600 leading-relaxed max-w-lg mx-auto mt-3 mb-12 text-[15px]">
      Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod 
      tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, 
      quis nostrud exercitation ullamco laboris nisi ut.
    </p>

    {/* Stats */}
    <div className="flex justify-center gap-8">
      {/* First Stat */}
      <div className="bg-white shadow-md text-center px-12 py-6 rounded-sm">
        <h3 className="text-4xl font-bold text-[#FF9B00] leading-none">250</h3>
        <p className="text-gray-500 text-sm mt-1">Happy Clients</p>
      </div>

      {/* Second Stat */}
      <div className="bg-white shadow-md text-center px-12 py-6 rounded-sm">
        <h3 className="text-4xl font-bold text-[#FF9B00] leading-none">920</h3>
        <p className="text-gray-500 text-sm mt-1">Winning Case</p>
      </div>
    </div>
  </div>
</div>


        {/* RIGHT IMAGE SIDE */}
        <div className="relative w-full flex justify-center">
          {/* Back Image (Lady Justice) */}
          <img
            src="https://themewagon.github.io/justlaw/assets/img/about/about-low-back.jpg"
            alt="Lady Justice"
            className="absolute top-[-40px] right-[50px] w-70 h-90 object-cover rounded-md shadow-lg"
          />
          {/* Front Image (Lawyer) */}
          <img
            src="https://themewagon.github.io/justlaw/assets/img/about/about-low-front.jpg"
            alt="Lawyer"
            className="relative z-10 w-80 h-96 object-cover rounded-md shadow-lg right-30"
          />
        </div>
      </div>

      {/* Scroll to Top Button
      <button className="fixed bottom-6 right-6 bg-red-600 text-white p-3 rounded-full shadow-lg hover:bg-red-700">
        ↑
      </button> */}





      
    </section>







  );
};

export default AboutSection;
