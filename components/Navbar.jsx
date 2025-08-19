import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const SidebarMenu = () => {
  const navigate = useNavigate();

  const handleContactClick = () => {
    navigate('/contact');
  };

  const handleCaseDetailsClick = () => {
    navigate('/case');
  };
  const handleBlogClick = () => {
    navigate('/blog');
  };

  return (
    <>
      {/* Invisible bridge for hover continuity */}
      <div className="absolute top-full -left-7 w-35 h-5 bg-transparent"></div>
      {/* Actual dropdown menu */}
      <div className="absolute top-full -left-7 mt-5 w-35 bg-white border-t-4 border-[#FF9B00] p-3 shadow-lg rounded-md z-50 
                      transform transition-all duration-500 ease-out
                      animate-[slideUp_0.5s_ease-out]">
        <ul className="space-y-4 text-[#124076] font-medium">
          <li 
            className="cursor-pointer hover:text-[#FF9B00] transition-colors"
            onClick={handleContactClick}
          >
            Contact
          </li>
          <li className="cursor-pointer hover:text-[#FF9B00] transition-colors">
            <Link to="/about-page">About</Link>
          </li>
          <li className="cursor-pointer hover:text-[#FF9B00] transition-colors">
            <Link to="/challan">challan</Link>
          </li>
          <li 
            className="cursor-pointer hover:text-[#FF9B00] transition-colors"
            onClick={handleBlogClick}
          >
            Blog
          </li>
          <li 
            className="cursor-pointer hover:text-[#FF9B00] transition-colors"
            // onClick={handleBlogClick}
          >
            
          </li>
        </ul>
        <style jsx>{`
          @keyframes slideUp {
            0% {
              opacity: 0;
              transform: translateY(20px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}</style>
      </div>
    </>
  );
};

const BlogMenu = () => {
  const navigate = useNavigate();

  const handleBlogClick = () => {
    navigate('/blog');
  };

  return (
    <>
      {/* Invisible bridge for hover continuity */}
      <div className="absolute top-full -left-7 w-35 h-5 bg-transparent"></div>
      {/* Actual dropdown menu */}
      <div className="absolute top-full -left-7 mt-5 w-35 bg-white border-t-4 border-[#FF9B00] p-3 shadow-lg rounded-md z-50 
                      transform transition-all duration-500 ease-out
                      animate-[slideUp_0.5s_ease-out]">
        <ul className="space-y-4 text-[#124076] font-medium">
          <li 
            className="cursor-pointer hover:text-[#FF9B00] transition-colors"
            onClick={handleBlogClick}
          >
            Blog
          </li>
          <li className="cursor-pointer hover:text-[#FF9B00] transition-colors">
            <a href="#blog-details">Blog Details</a>
          </li>
        </ul>
        <style jsx>{`
          @keyframes slideUp {
            0% {
              opacity: 0;
              transform: translateY(20px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}</style>
      </div>
    </>
  );
};

const Navbar = () => {
  const [showServicesMenu, setShowServicesMenu] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const [showBlogMenu, setShowBlogMenu] = useState(false);
const servicesTopics = [
  "FAMILY LAW",
  "DOWRY CASE LAW",
  "CHILD CUSTODY LAW",
  "MARRIAGE REGISTRATION",
  "COURT MARRIAGE LAW",
  "DRUNK AND DRIVE CASE",
  "CYBER LAW",
  "PROPERTY LAW",
  "SUPREME COURT LAWYERS",
  "SERVICE AND CAT MATTERS LAW",
  "LABOUR AND INDUSTRIAL LAW",
];

React.useEffect(() => {
  const style = document.createElement('style');
  style.innerHTML = `
      @keyframes slideUp {
            0% {
              opacity: 0;
              transform: translateY(20px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }
  `;
  document.head.appendChild(style);
  return () => {
    document.head.removeChild(style);
  };
}, []);

const ServicesMenu = () => (
  <div className="absolute top-full -left-7 mt-5 w-64 bg-white border-t-4 border-[#FF9B00] p-3 shadow-lg rounded-md z-50 transform transition-all duration-500 ease-out animate-[slideUp_0.5s_ease-out]">
    <ul className="space-y-2 text-[#124076] font-semibold">
      {servicesTopics.map((topic, idx) => (
        topic === "FAMILY LAW" ? (
          <li key={idx} className="cursor-pointer hover:text-[#FF9B00] transition-colors text-base">
            <Link to="/ourservices" className="block w-full h-full">{topic}</Link>
          </li>
        ) : topic === "DOWRY CASE LAW" ? (
          <li key={idx} className="cursor-pointer hover:text-[#FF9B00] transition-colors text-base">
            <Link to="/dowarycaselaw" className="block w-full h-full">{topic}</Link>
          </li>
        ) : (
          <li key={idx} className="cursor-pointer hover:text-[#FF9B00] transition-colors text-base">
            {topic}
          </li>
        )
      ))}
    </ul>
  </div>
);

  return (
    <nav className="bg-[#124076] sticky top-0 z-50 shadow-md">
      <div className="max-w-[1440px] mx-auto px-6 py-3 flex items-center justify-between">
        {/* Left: Logo and Title */}
        <div className="flex items-center space-x-2">
          <Link to="/">
            <img
              src="https://themewagon.github.io/justlaw/assets/img/logo/logo.png"
              alt="logo"
              className="h-8 w-auto cursor-pointer"
            />
          </Link>
          
          
        </div>

        {/* Center: Navigation Menu */}
        <ul className="flex space-x-10">
          <li className="text-white font-semibold text-sm cursor-pointer hover:text-[#FF9B00]">
            <Link to="/">Home</Link>
          </li>
          <div 
            className="relative group"
            onMouseEnter={() => setShowServicesMenu(true)}
            onMouseLeave={(e) => {
              // Only close if mouse leaves both button and dropdown
              const related = e.relatedTarget;
              if (!related || !related.closest('.services-dropdown')) {
                setShowServicesMenu(false);
              }
            }}
          >
            <li className="text-white font-semibold text-sm cursor-pointer hover:text-[#FF9B00]">
              Services
            </li>
            <div className="absolute top-0 left-0 w-full h-full"></div>
            {showServicesMenu && (
              <div 
                className="absolute top-full -left-7 pt-0 services-dropdown"
                onMouseEnter={() => setShowServicesMenu(true)}
                onMouseLeave={(e) => {
                  const related = e.relatedTarget;
                  if (!related || !related.closest('.relative.group')) {
                    setShowServicesMenu(false);
                  }
                }}
              >
                <ServicesMenu />
              </div>
            )}
          </div>
          <li className="text-white font-semibold text-sm cursor-pointer hover:text-[#FF9B00]">
            <Link to="/about-page">About</Link>
          </li>
          <li className="text-white font-semibold text-sm cursor-pointer hover:text-[#FF9B00]">
            <Link to="/challan">Challan</Link>
          </li>
          <li 
            className="text-white font-semibold text-sm cursor-pointer hover:text-[#FF9B00] relative group"
            onMouseEnter={() => setShowBlogMenu(true)}
            onMouseLeave={() => setShowBlogMenu(false)}
          >
            Blog
            <div className="absolute top-0 left-0 w-full h-full"></div>
            {showBlogMenu && (
              <div 
                className="absolute top-full -left-7 pt-0"
                onMouseEnter={() => setShowBlogMenu(true)}
                onMouseLeave={() => setShowBlogMenu(false)}
              >
                <BlogMenu />
              </div>
            )}
          </li>
          <li 
            className="text-white font-semibold text-sm cursor-pointer hover:text-[#FF9B00] relative group"
            onMouseEnter={() => setShowSidebar(true)}
            onMouseLeave={() => setShowSidebar(false)}
          >
            Pages
            <div className="absolute top-0 left-0 w-full h-full"></div>
            {showSidebar && (
              <div 
                className="absolute top-full -left-7 pt-0"
                onMouseEnter={() => setShowSidebar(true)}
                onMouseLeave={() => setShowSidebar(false)}
              >
                <SidebarMenu />
              </div>
            )}
          </li>
        </ul>

        {/* Right: Button and Login */}
        <div className="flex items-center space-x-4 mr-10">
          <Link to="/TalkToLawyer">
            <button className="
              relative group overflow-hidden 
              bg-[#FF9B00] text-white 
              font-semibold px-6 py-2 rounded-4xl 
              transition-all duration-300
              hover:text-[#716eef]
              before:content-[''] before:absolute before:inset-0 
              before:bg-white before:z-0
              before:transition-transform before:duration-500 before:ease-in-out
              before:scale-x-0 before:origin-right
              hover:before:scale-x-100 hover:before:origin-left
            ">
              <span className="relative z-10">Talk to Lawyers</span>
            </button>
          </Link>

          {/* Login Link */}
          <Link 
            to="/SigIn" 
            className="text-white hover:text-[#FF9B00] font-semibold text-sm transition-colors duration-300 flex items-center space-x-1"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
            </svg>
            <span>Login</span>
          </Link>

          
        </div>
      </div>
    </nav>
  );
};

export default Navbar;




