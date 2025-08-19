import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#124076] text-white py-6 px-4">
      <div className="max-w-7xl mx-auto flex justify-between text-sm mt-10 mb-15">
        {/* Just Law Section */}
        <div className="flex items-center space-x-3">
          {/* <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center">
            <span className="text-white text-xl font-bold">L</span>
          </div> */}
          <div className="w-40">
             <div className="flex items-center space-x-2">
          <img
            src="https://themewagon.github.io/justlaw/assets/img/logo/logo.png"
            alt="logo"
            className="h-8 w-auto"
          />
          
          
        </div>
            <p className="text-gray-400 text-xs leading-tight mt-1">
              Seddo eiusmod tempor incididunt ut labore et dolore magna aliqua. consectetur adipiscing elit, sed do eiusmod tempor.
            </p>
            <div className="flex space-x-2 mt-2">
            <span className="w-6 h-6 bg-gray-700 rounded-full flex items-center justify-center text-white-400 text-xs hover:bg-[#FF9B00]">f</span>
            <span className="w-6 h-6 bg-gray-700 rounded-full flex items-center justify-center text-white-400 text-xs hover:bg-[#FF9B00]">t</span>
            <span className="w-6 h-6 bg-gray-700 rounded-full flex items-center justify-center text-white-400 text-xs hover:bg-[#FF9B00]">in</span>
            <span className="w-6 h-6 bg-gray-700 rounded-full flex items-center justify-center text-white-400 text-xs hover:bg-[#FF9B00]">Be</span>
          </div>
          </div>
        </div>

        {/* Company Section */}
        <div className="w-24">
          <h4 className="text-lg font-semibold mb-2">Company</h4>
          <ul className="text-gray-400 text-xs space-y-1">
            <li>Home</li>
            <li>About Us</li>
            <li>Browse Pets</li>
            <li>Blog</li>
            <li>Contact Us</li>
          </ul>
        </div>

        {/* Services Section with Icons Below */}
        <div className="w-32">
          <h4 className="text-lg font-semibold mb-2">Services</h4>
          <ul className="text-gray-400 text-xs space-y-1">
            <li>O'Connor Group</li>
            <li>Our Business Model</li>
            <li>Our Lawyers Team</li>
            <li>Most Recent Cases</li>
            <li>Hot Lawyers News</li>
          </ul>
          
        </div>

        {/* Newsletter Section */}
        <div className="w-48">
          <h4 className="text-lg font-semibold mb-2">Newsletter</h4>
          <p className="text-gray-400 text-xs mb-2">For Latest update Sign up here</p>
          <input
            type="text"
            placeholder="Email Address"
            className="w-full p-2 mb-2 text-black text-xs rounded bg-white"
          />
          <button className="w-full bg-[#FF9B00] text-white text-xs p-2 rounded">SUBSCRIBE &gt;</button>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto flex justify-end items-center mt-6  pt-4 text-xs">
        <p className="text-gray-400 mr-100 mb-10 pr-20">
          Copyright ©2025 All rights reserved | This template is made with 💛 by Colorlib
        </p>
       
      </div>
    </footer>
  );
};

export default Footer;