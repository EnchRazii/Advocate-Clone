import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 768);
  const [aboutDropdown, setAboutDropdown] = useState(false);
  const [blogDropdown, setBlogDropdown] = useState(false);
  const [pagesDropdown, setPagesDropdown] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleAboutHover = () => {
    setAboutDropdown(true);
  };

  const handleAboutLeave = () => {
    setAboutDropdown(false);
  };

  const handleAboutClick = () => {
    setAboutDropdown(false);
  };

  const handleBlogHover = () => {
    setBlogDropdown(true);
  };

  const handleBlogLeave = () => {
    setBlogDropdown(false);
  };

  const handlePagesHover = () => {
    setPagesDropdown(true);
  };

  const handlePagesLeave = () => {
    setPagesDropdown(false);
  };

  const handleServicesHover = () => {
    setServicesDropdown(true);
  };

  const handleServicesLeave = () => {
    setServicesDropdown(false);
  };

  // Handle window resize to detect desktop/mobile
  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <nav className="bg-[#124076] text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-[14400px] mx-auto px-4 sm:px-6 lg:px-8 py-2 sm:py-3 flex items-center justify-between">
        {/* Logo - Visible on all devices */}
        {/* Left: Logo and Title */} <div className="flex items-center space-x-2"> <Link to="/"> <img src="https://themewagon.github.io/justlaw/assets/img/logo/logo.png" alt="logo" className="h-8 w-auto cursor-pointer" /> </Link> </div>

        {/* Mobile Hamburger Menu - Only visible below 768px */}
        <div className={isDesktop ? 'hidden' : 'flex items-center'}>
          <button
            onClick={toggleMobileMenu}
            className="text-white focus:outline-none p-1"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={isMobileMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
              />
            </svg>
          </button>
        </div>

        {/* Desktop Navigation and Buttons - Visible on 768px and above */}
        <div className={isDesktop ? 'flex items-center justify-between w-full' : 'hidden'}>
          {/* Navigation Links */}
          <ul className="flex space-x-4 lg:space-x-6 ml-80">
            <li className="hover:text-[#FF9B00] cursor-pointer text-sm sm:text-base">
              <Link to="/">Home</Link>
            </li>
            <li className="hover:text-[#FF9B00] cursor-pointer text-sm sm:text-base relative"
                onMouseEnter={handleServicesHover}
                onMouseLeave={handleServicesLeave}
            >
              <Link to="">Services</Link>
              {servicesDropdown && (
                <div className="absolute left-0 top-full mt-4 w-60 bg-white shadow-lg rounded z-50 animate-slide-up -ml-7"
                  style={{ animation: 'slideUp 0.4s cubic-bezier(0.4,0,0.2,1)' }}>
                  <div className="border-t-4 border-[#FF9B00] w-full mb-2"></div>
                  <ul className="py-4 px-6 text-[#124076] text-base font-semibold space-y-4">
                    <li className="hover:text-[#FF9B00] transition-colors cursor-pointer"><Link to="/our-services">FAMILY LAW</Link></li>
                    <li className="hover:text-[#FF9B00] transition-colors cursor-pointer"><Link to="/dowarycaselaw">DOWRY CASE LAW</Link></li>
                    <li className="hover:text-[#FF9B00] transition-colors cursor-pointer">CHILD CUSTODY LAW</li>
                    
                    <li className="hover:text-[#FF9B00] transition-colors cursor-pointer">COURT MARRIAGE  LAW</li>
                    <li className="hover:text-[#FF9B00] transition-colors cursor-pointer">DRUNK AND DRIVE CASE</li>
                    <li className="hover:text-[#FF9B00] transition-colors cursor-pointer">CYBER LAW</li>
                    <li className="hover:text-[#FF9B00] transition-colors cursor-pointer">PROPERTY LAW</li>
                  </ul>
                </div>
              )}
            </li>
            <li className="hover:text-[#FF9B00] cursor-pointer text-sm sm:text-base relative"
                onMouseEnter={handleAboutHover}
                onMouseLeave={handleAboutLeave}
            >
              <Link to="" onClick={handleAboutClick}>About</Link>
              {aboutDropdown && (
                <div className="absolute left-0 top-full mt-4 w-63 bg-white shadow-lg rounded z-50 animate-slide-up -ml-7"
                  style={{ animation: 'slideUp 0.4s cubic-bezier(0.4,0,0.2,1)' }}>
                  <div className="border-t-4 border-[#FF9B00] w-full mb-2"></div>
                  <ul className="py-4 px-6 text-[#124076] text-base font-semibold space-y-4">
                    <li className="hover:text-[#FF9B00] transition-colors cursor-pointer"> <Link to="/our-company">Our Company</Link></li>
                    <li className="hover:text-[#FF9B00] transition-colors cursor-pointer"> <Link to="/our-leadership">Our Leadership</Link></li>
                    <li className="hover:text-[#FF9B00] transition-colors cursor-pointer"> <Link to="/culture-and-responsibility">Culture & Responsibility</Link></li>
                    <li className="hover:text-[#FF9B00] transition-colors cursor-pointer"><Link to="/rule-of-law">Advancing The Rule Of Law</Link></li>
                    
                  </ul>
                </div>
              )}
            </li>
            <li className="hover:text-[#FF9B00] cursor-pointer text-sm sm:text-base relative"
                onMouseEnter={handleBlogHover}
                onMouseLeave={handleBlogLeave}
            >
              <Link to="">Blog</Link>
              {blogDropdown && (
                <div className="absolute left-0 top-full mt-4 w-40 bg-white shadow-lg rounded z-50 animate-slide-up -ml-7"
                  style={{ animation: 'slideUp 0.4s cubic-bezier(0.4,0,0.2,1)' }}>
                  <div className="border-t-4 border-[#FF9B00] w-full mb-2"></div>
                  <ul className="py-4 px-6 text-[#124076] text-base font-semibold space-y-4">
                    <li className="hover:text-[#FF9B00] transition-colors cursor-pointer"><Link to="/blog">Blog</Link></li>
                    <li className="hover:text-[#FF9B00] transition-colors cursor-pointer">Blog Deteails</li>
                    
                  </ul>
                </div>
              )}
            </li>

<li className="hover:text-[#FF9B00] cursor-pointer text-sm sm:text-base">
              <Link to="/challan">Challan</Link>
            </li>


            <li className="hover:text-[#FF9B00] cursor-pointer text-sm sm:text-base relative"
                onMouseEnter={handlePagesHover}
                onMouseLeave={handlePagesLeave}
            > 
              <Link to="">Pages</Link>
              {pagesDropdown && (
                <div className="absolute left-0 top-full mt-2 w-45 bg-white shadow-lg rounded z-50 animate-slide-up -ml-7"
                  style={{ animation: 'slideUp 0.4s cubic-bezier(0.4,0,0.2,1)' }}>
                  <div className="border-t-4 border-[#FF9B00] w-full mb-2"></div>
                  <ul className="py-4 px-6 text-[#124076] text-base font-semibold space-y-4">
                    <li className="hover:text-[#FF9B00] transition-colors cursor-pointer"><Link to="/contact">Contact Us</Link></li>
                    <li className="hover:text-[#FF9B00] transition-colors cursor-pointer"> <Link to="/pages/about">About</Link></li>
                    
                    <li className="hover:text-[#FF9B00] transition-colors cursor-pointer"><Link to="/blog">Blog</Link></li>
                    <li className="hover:text-[#FF9B00] transition-colors cursor-pointer"><Link to="/challan">Challan</Link></li>
                  </ul>
                </div>
              )}
            </li>
            
          </ul>

          {/* Buttons */}
          <div className="flex items-center space-x-2 sm:space-x-4 ml-4">
            <Link to="/TalkToLawyer">
              <button className="bg-[#FF9B00] text-white font-semibold px-3 sm:px-4 py-1 sm:py-2 rounded-full text-xs sm:text-sm hover:bg-[#e68a00] transition-colors">
                Talk to Lawyers
              </button>
            </Link>
            <Link to="/sigin" className="flex items-center space-x-1 hover:text-[#FF9B00] text-xs sm:text-sm">
              <svg className="w-3 sm:w-4 h-3 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
              </svg>
              <span>Login</span>
            </Link>
          </div>
        </div>

        {/* Mobile Navigation Sidebar - Visible below 768px */}
        <div
          className={`${isDesktop ? 'hidden' : ''} fixed top-0 right-0 h-full w-full bg-[#124076] z-50 transform transition-transform duration-300 ease-in-out ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex justify-end p-4">
            <button
              onClick={toggleMobileMenu}
              className="text-white focus:outline-none p-1"
              aria-label="Close menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <ul className="flex flex-col space-y-6 p-6 text-white font-semibold text-base">
            <li className="hover:text-[#FF9B00] cursor-pointer">
              <Link to="/" onClick={toggleMobileMenu}>Home</Link>
            </li>
            <li className="hover:text-[#FF9B00] cursor-pointer">
              <Link to="/services" onClick={toggleMobileMenu}>Services</Link>
            </li>
            <li className="hover:text-[#FF9B00] cursor-pointer">
              <Link to="/about" onClick={toggleMobileMenu}>About</Link>
            </li>
            <li className="hover:text-[#FF9B00] cursor-pointer">
              <Link to="/challan" onClick={toggleMobileMenu}>Challan</Link>
            </li>
            <li className="hover:text-[#FF9B00] cursor-pointer">
              <Link to="/blog" onClick={toggleMobileMenu}>Blog</Link>
            </li>
            <li className="hover:text-[#FF9B00] cursor-pointer relative">
              <span className="cursor-pointer flex items-center" onClick={() => setPagesDropdown(!pagesDropdown)}>
                Pages
                <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </span>
              {pagesDropdown && (
                <ul className="bg-white shadow-lg rounded-lg py-2 absolute left-0 w-48 z-20 text-[#124076] mt-2">
                  <li className="hover:text-[#FF9B00] transition-colors cursor-pointer">
                    <Link to="/pages/about" onClick={toggleMobileMenu}>About</Link>
                  </li>
                  <li className="hover:text-[#FF9B00] transition-colors cursor-pointer">
                    <Link to="/contact" onClick={toggleMobileMenu}>Contact Us</Link>
                  </li>
                  <li className="hover:text-[#FF9B00] transition-colors cursor-pointer">
                    <Link to="/challan" onClick={toggleMobileMenu}>Challan</Link>
                  </li>
                  <li className="hover:text-[#FF9B00] transition-colors cursor-pointer">
                    <Link to="/blog" onClick={toggleMobileMenu}>Blog</Link>
                  </li>
                </ul>
              )}
            </li>
            <li className="hover:text-[#FF9B00] cursor-pointer">
              <Link to="/TalkToLawyer" onClick={toggleMobileMenu}>
                <button className="bg-[#FF9B00] text-white font-semibold px-4 py-2 rounded-full w-full text-center hover:bg-[#e68a00] transition-colors">
                  Talk to Lawyers
                </button>
              </Link>
            </li>
            <li className="hover:text-[#FF9B00] cursor-pointer flex items-center space-x-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
              </svg>
              <Link to="/sigin" onClick={toggleMobileMenu}>Login</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;