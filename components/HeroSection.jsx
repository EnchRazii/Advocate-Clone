import React from 'react';
import { motion } from "framer-motion";


const HeroSection = () => {
  return (
  <div id="hero-section" className="relative bg-cover bg-center h-[646px] w-screen min-w-full" style={{ backgroundImage: "url('https://themewagon.github.io/justlaw/assets/img/hero/h1_hero.jpg')" }}>
      <div className="absolute inset-0  "></div>
  <div className="relative z-10 flex flex-col justify-center items-start h-full text-white px-0 py-8 md:p-20 w-full">
       <style>
{`
@keyframes slideUpFromBox {
  0% {
    transform: translateY(80px);
    opacity: 0;
  }
  100% {
    transform: translateY(0);
    opacity: 1;
  }
}
.animate-from-box {
  animation: slideUpFromBox 1s ease-out forwards;
}
`}
</style>

<div className="absolute inset-0 bg-black opacity-30"></div>

<div className="relative z-10 flex flex-col justify-center items-start h-full text-white px-0 py-8 md:p-20 animate-from-box w-full">
  <p className="md:text-2xl font-light text-gray-200">
    Professional Lawyers
  </p>
  <h1 className="text-5xl md:text-6xl font-serif my-4 text-black">
    We Will Fight
    <br />
    For You Like A Friend
  </h1>
  
  {/* Video Popup Button */}
  
</div>

      <div className="absolute bottom-0 left-0 w-full flex justify-start">
    <div className="bg-[#FF9B00] p-4 md:p-10 flex items-center justify-between w-full mr-220">
        {/* Text - Left to Right Animation */}
        <motion.div
          className="text-white"
          initial={{ x: -300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="text-sm ">Schedule a Free Consultation 24/7</p>
          <p className="text-3xl font-bold mt-2">01654.066.456</p>
        </motion.div>

        {/* Video Popup Button - Right to Left Animation */}
        <motion.div
          initial={{ x: 200, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className=" md:-mr-18"
        >
          <a 
            className="popup-video ani-btn inline-block" 
            href="https://www.youtube.com/watch?v=1aP-TXUpNoU" 
            tabIndex="0"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="relative group">
              <div className="bg-white rounded-full p-4 hover:bg-[#FF9B00] transition-all duration-300 animate-pulse">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-gray-800 group-hover:text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <div className="absolute inset-0 rounded-full border-2 border-white animate-ping opacity-75"></div>
            </div>
          </a>
        </motion.div>
      </div>
    </div>
      </div>
      <button 
        className="fixed bottom-8 right-8 bg-[#FF9B00] text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg hover:bg-[#FF9B00] transition-colors duration-300"
        onClick={() => {
          const hero = document.getElementById('hero-section');
          if (hero) {
            hero.scrollIntoView({ behavior: 'smooth' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
        </svg>
      </button>
    </div>
  );
};

export default HeroSection;
