import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function WordsClients() {
  const testimonials = [
    {
      text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      name: "Raziya Sultan",
      img: "/raziya.jpg",
    },
    {
      text: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      name: "John Doe",
      img: "https://randomuser.me/api/portraits/men/45.jpg",
    },
    {
      text: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
      name: "Sarah Khan",
      img: "https://randomuser.me/api/portraits/women/60.jpg",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      className="relative bg-cover bg-center bg-no-repeat py-20"
      style={{
        backgroundImage:
          "url('https://themewagon.github.io/justlaw/assets/img/testmonial/testi_bg.png')",
      }}
    >
      {/* Dark Overlay */}
      {/* <div className="absolute inset-0 bg-black bg-opacity-70"></div> */}

      {/* Content */}
      <div className="relative z-10 text-center max-w-3xl mx-auto px-4">
        {/* Title */}
        <h2 className="text-4xl font-bold text-white">Words From Clients</h2>

         {/* Red Double Underline */}
    <div className="mb-10">
      {/* Red line */}
      <div className="w-20 h-[3px] bg-[#FF9B00] mx-auto relative mt-7">
        {/* Small white bar moving */}
        <span className="absolute top-0 left-0 h-full w-3 bg-white animate-slide"></span>
      </div>
    </div>
        {/* Animated Testimonial */}
        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 100, opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Text */}
              <p className="text-white text-lg leading-relaxed">
                {testimonials[activeIndex].text}
              </p>

              {/* Client Info */}
              <div className="mt-8 flex flex-col items-center">
                <img
                  src={testimonials[activeIndex].img}
                  alt={testimonials[activeIndex].name}
                  className="w-20 h-20 rounded-full border-2 border-white object-cover"
                />
                <h4 className="text-white font-semibold mt-3">
                  {testimonials[activeIndex].name}
                </h4>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Dots */}
        <div className="flex justify-center space-x-2 mt-4">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                activeIndex === index ? "bg-white" : "bg-gray-400"
              }`}
            ></button>
          ))}
        </div>
      </div>
    </section>
  );
}
