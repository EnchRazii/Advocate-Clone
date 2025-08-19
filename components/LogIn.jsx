import React from "react";

export default function LogIn() {
  return (
    <div className="flex min-h-screen">
      {/* Left Section - Updated to match screenshot */}
      <div className="w-2/3 bg-gradient-to-b from-[#124076] to-[#124076] text-white flex flex-col justify-center items-center relative">
        <div className="text-center max-w-md px-6 relative">
          <img
            src="https://themewagon.github.io/justlaw/assets/img/logo/logo.png"
            alt="LegalKart Logo"
            className="absolute right-0 h-10 "
            style={{right: 400}}
          />
          <img
            src="https://img.freepik.com/premium-photo/portrait-lawyer-business-man-with-arms-crossed-city-smile-outdoor-urban-street-face-happy-confident-professional-entrepreneur-male-attorney-from-india-with-success-mindset_590464-183438.jpg"
            alt="Lawyer"
            className="mx-auto mb-6 h-[300px] object-cover rounded-lg shadow-lg"
          />
          <p className="text-lg mb-2">Enjoy the benefits of being a LK Lawyer</p>
          <h1 className="text-4xl font-bold leading-snug">
            Manage your <span className="text-yellow-400">Legal practice</span> <br />
            from anywhere anytime
          </h1>
        </div>
      </div>

      {/* Right Section - Login form remains as before */}
      <div className="w-1/2 flex items-center justify-center bg-white mb-30">
        <div className="max-w-sm w-full px-8">
          <h2 className="text-2xl font-bold mb-2">Login to your Account</h2>
          <p className="text-gray-500 mb-6">
            See what is going on with your business
          </p>

          <input
            type="text"
            placeholder="Enter Your Mobile"
            className="w-full border border-gray-300 rounded-md px-4 py-3 mb-4 focus:outline-none focus:ring-2 focus:ring-[#124076]"
          />

          <button className="w-full bg-[#FF9B00] text-white py-3 rounded-md font-semibold hover:bg-[#FF9B00] transition">
            Login
          </button>

          <p className="mt-6 text-center text-gray-600">
            Not Registered Yet?{" "}
            <a href="#" className="text-[#124076] font-medium hover:underline">
              Create an account
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
