import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#124076] text-white py-6 px-4">
      {/* ------------------- PARENT CONTAINER ------------------- */}
      <div
        className="
          max-w-7xl mx-auto 
          md:flex flex-col   /* 👉 Mobile view: items column me stack ho jaye */
          flex-row    /* 👉 Desktop view: row me side by side ho jaye */
          md:justify-between 
          text-sm mt-10 
          space-y-8 md:space-y-0
        "
      >
        {/* ------------------- Just Law Section ------------------- */}
        <div className="w-full md:w-auto">
          <div className="w-40">
            <div className="flex items-center space-x-2">
              <img
                src="https://themewagon.github.io/justlaw/assets/img/logo/logo.png"
                alt="logo"
                className="h-8 w-auto"
              />
            </div>
            <p className="text-gray-400 text-row leading-tight mt-2">
              Seddo eiusmod tempor incididunt ut labore et dolore magna aliqua.
              consectetur adipiscing elit, sed do eiusmod tempor.
            </p>
            <div className="flex space-x-2 mt-3">
              {/* Social Icons (same for mobile & desktop) */}
              <span className="w-6 h-6 bg-gray-700 rounded-full flex items-center justify-center text-xs hover:bg-[#FF9B00] cursor-pointer">f</span>
              <span className="w-6 h-6 bg-gray-700 rounded-full flex items-center justify-center text-xs hover:bg-[#FF9B00] cursor-pointer">t</span>
              <span className="w-6 h-6 bg-gray-700 rounded-full flex items-center justify-center text-xs hover:bg-[#FF9B00] cursor-pointer">in</span>
              <span className="w-6 h-6 bg-gray-700 rounded-full flex items-center justify-center text-xs hover:bg-[#FF9B00] cursor-pointer">Be</span>
            </div>
          </div>
        </div>

        {/* ------------------- Company Section ------------------- */}
        <div className="w-full md:w-auto">
          <h4 className="text-lg font-semibold mb-2">Company</h4>
          <ul className="text-gray-400 text-xs space-y-1">
            <li>Home</li>
            <li>About Us</li>
            <li>Browse Pets</li>
            <li>Blog</li>
            <li>Contact Us</li>
          </ul>
        </div>

        {/* ------------------- Services Section ------------------- */}
        <div className="w-full md:w-auto">
          <h4 className="text-lg font-semibold mb-2">Services</h4>
          <ul className="text-gray-400 text-xs space-y-1">
            <li>O'Connor Group</li>
            <li>Our Business Model</li>
            <li>Our Lawyers Team</li>
            <li>Most Recent Cases</li>
            <li>Hot Lawyers News</li>
          </ul>
        </div>

        {/* ------------------- Newsletter Section ------------------- */}
        <div className="w-full md:w-auto">
          <h4 className="text-lg font-semibold mb-2">Newsletter</h4>
          <p className="text-gray-400 text-xs mb-2">
            For Latest update Sign up here
          </p>
          <input
            type="text"
            placeholder="Email Address"
            className="w-50 p-2 mb-2 text-black text-xs rounded bg-white"
          />
          <button className="w-50 bg-[#FF9B00] text-white text-xs p-2 rounded">
            SUBSCRIBE &gt;
          </button>
        </div>
      </div>

      {/* ------------------- COPYRIGHT ------------------- */}
      <div
        className="
          max-w-7xl mx-auto 
          flex flex-col             /* 👉 Mobile: center align niche */
          md:flex-row               /* 👉 Desktop: ek line me right align */
          justify-center md:justify-end 
          items-center mt-6 pt-4 
          text-xs text-center md:text-right
        "
      >
        <p className="text-gray-400">
          Copyright ©2025 All rights reserved | This template is made with 💛 by
          Colorlib
        </p>
      </div>
    </footer>
  );
};

export default Footer;
