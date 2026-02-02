import React, { useState } from "react";
import { Link } from "react-router-dom";
import LogIn from "./LogIn";

export default function SigIn() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Consultations");
  const [closeTimeout, setCloseTimeout] = useState(null);
  const [isSignUp, setIsSignUp] = useState(false); // State to toggle between Sign In and Sign Up
  const [showLawyerModal, setShowLawyerModal] = useState(false);

  const handleMouseEnter = () => {
    if (closeTimeout) {
      clearTimeout(closeTimeout);
      setCloseTimeout(null);
    }
    setIsMenuOpen(true);
  };

  const handleMouseLeave = () => {
    const timeout = setTimeout(() => {
      setIsMenuOpen(false);
    }, 200);
    setCloseTimeout(timeout);
  };

  return (
    <div
      className="min-h-screen flex flex-col relative"
      style={{
        backgroundImage: `url('https://static.vecteezy.com/system/resources/thumbnails/022/144/573/small_2x/judge-gavel-with-justice-lawyers-having-team-meeting-at-law-firm-in-background-concepts-of-law-generative-ai-photo.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Top Navigation */}
      <header className="flex justify-between items-center px-8 py-4 relative z-10">
        {/* Logo */}
        <div className="flex items-center space-x-2 ml-40">
          <img
            src="https://themewagon.github.io/justlaw/assets/img/logo/logo.png"
            alt="Logo"
            className="h-10"
          />
        </div>

        {/* Menu */}
        <nav className="flex items-center space-x-6 text-white text-sm font-medium mr-40 relative">
          <div
            className="relative menu-button"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <button className="flex items-center space-x-1 hover:text-orange-400 transition-colors">
              <span>Main Menu</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-4 h-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                />
              </svg>
            </button>

            {/* Dropdown */}
            {isMenuOpen && (
              <div
                className="dropdown-container fixed top-20 left-0 right-0 bg-white shadow-xl border border-gray-200 text-black z-50 mx-8 min-h-[500px]"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <div className="border-b border-gray-200">
                  <nav className="flex space-x-8 px-8 pt-4">
                    {["Consultations", "Property", "Document", "Start Up"].map(
                      (tab) => (
                        <button
                          key={tab}
                          onClick={() => setActiveTab(tab)}
                          className={`py-3 px-1 border-b-2 font-medium text-sm ${
                            activeTab === tab
                              ? "border-blue-500 text-blue-600"
                              : "border-transparent text-gray-500 hover:text-gray-700"
                          }`}
                        >
                          {tab}
                        </button>
                      )
                    )}
                  </nav>
                </div>

                <div className="p-12 min-h-[200px]">
                  {activeTab === "Consultations" && (
                    <div className="grid grid-cols-2 gap-6">
                      <Link
                        to="/TalkToLawyer"
                        className="flex items-center p-4 space-x-4 hover:bg-gray-200 rounded-lg"
                      >
                        <div className="bg-gray-100 w-12 h-12 rounded-lg flex items-center justify-center">
                          <svg
                            className="w-6 h-6 text-gray-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                            />
                          </svg>
                        </div>
                        <h3 className="font-medium text-gray-800 text-base">
                          Talk to Lawyer
                        </h3>
                      </Link>

                      <Link
                        to="/ask-lawyer"
                        className="flex items-center p-4 space-x-4 hover:bg-gray-200 rounded-lg"
                      >
                        <div className="bg-gray-100 w-12 h-12 rounded-lg flex items-center justify-center">
                          <svg
                            className="w-6 h-6 text-gray-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                            />
                          </svg>
                        </div>
                        <h3 className="font-medium text-gray-800 text-base">
                          Ask to Lawyer
                        </h3>
                      </Link>
                    </div>
                  )}

                  {activeTab === "Property" && (
                    <div className="grid grid-cols-2 gap-8">
                      <div className="text-center p-8 border rounded-xl">
                        <div className="bg-green-100 w-20 h-20 rounded-xl flex items-center justify-center mx-auto mb-6">
                          <svg
                            className="w-10 h-10 text-green-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z"
                            />
                          </svg>
                        </div>
                        <h3 className="font-semibold text-gray-800 mb-3 text-lg">
                          Property Registration
                        </h3>
                        <p className="text-base text-gray-600">
                          Complete registration services
                        </p>
                      </div>
                      <div className="text-center p-8 border rounded-xl">
                        <div className="bg-purple-100 w-20 h-20 rounded-xl flex items-center justify-center mx-auto mb-6">
                          <svg
                            className="w-10 h-10 text-purple-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                            />
                          </svg>
                        </div>
                        <h3 className="font-semibold text-gray-800 mb-3 text-lg">
                          Title Verification
                        </h3>
                        <p className="text-base text-gray-600">
                          Property title verification
                        </p>
                      </div>
                    </div>
                  )}

                  {activeTab === "Document" && (
                    <div className="space-y-6">
                      <div className="flex items-center p-6 hover:bg-gray-50 rounded-xl">
                        <div className="bg-indigo-100 w-16 h-16 rounded-xl flex items-center justify-center mr-6">
                          <svg
                            className="w-8 h-8 text-indigo-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                            />
                          </svg>
                        </div>
                        <div>
                          <h4 className="font-medium text-lg">
                            Legal Document Drafting
                          </h4>
                          <p className="text-base text-gray-600">
                            Contracts, Notices, Affidavits
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center p-6 hover:bg-gray-50 rounded-xl">
                        <div className="bg-red-100 w-16 h-16 rounded-xl flex items-center justify-center mr-6">
                          <svg
                            className="w-8 h-8 text-red-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                            />
                          </svg>
                        </div>
                        <div>
                          <h4 className="font-medium text-lg">Document Review</h4>
                          <p className="text-base text-gray-600">
                            Analysis, Compliance Check
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "Start Up" && (
                    <div className="grid grid-cols-2 gap-8">
                      <div className="text-center p-8 border rounded-xl">
                        <div className="bg-orange-100 w-20 h-20 rounded-xl flex items-center justify-center mx-auto mb-6">
                          <svg
                            className="w-10 h-10 text-orange-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                            />
                          </svg>
                        </div>
                        <h3 className="font-semibold text-gray-800 mb-3 text-lg">
                          Company Registration
                        </h3>
                        <p className="text-base text-gray-600">
                          Pvt Ltd, LLP, Partnership
                        </p>
                      </div>
                      <div className="text-center p-8 border rounded-xl">
                        <div className="bg-indigo-100 w-20 h-20 rounded-xl flex items-center justify-center mx-auto mb-6">
                          <svg
                            className="w-10 h-10 text-indigo-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                            />
                          </svg>
                        </div>
                        <h3 className="font-semibold text-gray-800 mb-3 text-lg">
                          Tax Registration
                        </h3>
                        <p className="text-base text-gray-600">
                          GST, PAN, TAN setup
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={() => setIsSignUp(false)}
            className="hover:text-orange-400 transition-colors bg-transparent border-none text-white–and-medium cursor-pointer"
          >
            Sign in
          </button>
          <button
            onClick={() => setIsSignUp(true)}
            className="hover:text-orange-400 transition-colors bg-transparent border-none text-white text-sm font-medium cursor-pointer"
          >
            Sign up
          </button>
          <button
            className="bg-[#FF9B00] text-white px-4 py-1 rounded hover:bg-[#FF9B00] transition-colors"
            onClick={() => setShowLawyerModal(true)}
          >
            Lawyers click here
          </button>
        </nav>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 flex-col md:flex-row items-center justify-center px-4">
        {/* Left Illustration */}
        <div className="hidden md:flex flex-1 justify-center">
           <img
            src="https://illustrations.popsy.co/gray/work-from-home.svg"
            alt="Illustration"
            className="max-w-sm"
          /> 
        </div>

        {/* Auth Form */}
        <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-sm">
          <h2 className="text-2xl font-semibold text-center">
            {isSignUp ? "Create an account" : "Sign in"}
          </h2>
          <p className="text-sm text-gray-500 text-center mb-6">
            {isSignUp
              ? "Please enter mobile number to create your account"
              : "Please enter mobile number to login to your account"}
          </p>

          <div className="flex border rounded-lg overflow-hidden mb-4">
            <select className="border-r px-3 py-2 outline-none text-gray-600">
              <option>+91</option>
              <option>+1</option>
              <option>+44</option>
            </select>
            <input
              type="tel"
              placeholder="Phone number"
              className="flex-1 px-3 py-2 outline-none"
            />
          </div>

          {isSignUp && (
            <div className="flex items-center mb-4 text-sm">
              <input type="checkbox" className="mr-2" />
              <span>
                By creating an account you agree with our{" "}
                <a href="#" className="text-blue-600">
                  Terms & Conditions
                </a>
              </span>
            </div>
          )}

          <button className="w-full bg-[#FF9B00] hover:bg-blue-800 text-white py-2 rounded-md font-semibold transition">
            {isSignUp ? "Sign up" : "Login"}
          </button>

          <p className="text-sm text-center mt-4">
            {isSignUp ? (
              <>
                Already have an account?{" "}
                <button
                  onClick={() => setIsSignUp(false)}
                  className="text-blue-600 font-medium hover:underline bg-transparent border-none cursor-pointer p-0"
                >
                  Sign in
                </button>
              </>
            ) : (
              <>
                Don't have an account?{" "}
                <button
                  onClick={() => setIsSignUp(true)}
                  className="text-blue-600 font-medium hover:underline bg-transparent border-none cursor-pointer p-0"
                >
                  Create Now
                </button>
              </>
            )}
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center text-white text-sm py-4 mt-8">
        2025 © Black Coat Technologies Pvt. Ltd. | All Rights Reserved <br />
        <div className="flex justify-center space-x-4 mt-2">
          <span>📞 +91-8448445049</span>
          <a href="mailto:info@legalkart.com" className="hover:text-blue-600">
            ✉️ info@legalkart.com
          </a>
          <a href="#" className="text-green-600 font-medium">
            Whatsapp
          </a>
        </div>
      </footer>

      {/* LawyerClickHere{logIn} Modal */}
      {showLawyerModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-full h-full mx-0 relative flex flex-col">
            <button
              onClick={() => setShowLawyerModal(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-xl font-bold z-10"
            >
              ×
            </button>
            <div className="flex-1 overflow-auto">
              <LogIn />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}