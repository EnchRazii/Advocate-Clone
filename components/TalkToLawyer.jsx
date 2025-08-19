import React, { useState } from 'react';
import { PhoneCall, ShieldCheck, Users } from "lucide-react";
import CallToAction from './CallToAction';
function TalkToLawyer() {

  // State for openIndex (should be inside component)
  const [openIndex, setOpenIndex] = useState(null);

  

  // State for Expert Areas Slider
  const [expertStart, setExpertStart] = useState(0);
  const [selected, setSelected] = useState(1449);
   const plans = [
    { price: 199 },
    { price: 549 },
    { price: 1449, recommended: true },
    { price: 2449 },
  ];


// media news
const newsItems = [
    {
      image: "https://www.legalkart.com/frontend/client_base_web/layout-optim/talk-to-lawyer-revamp/news-media1.jpg",
      tag: "The Financial Express",
      tagColor: "bg-blue-600",
      text: "Seeking any legal advice? Now get instant consultation on LegalKart.",
    },
    {
      image: "https://www.legalkart.com/frontend/client_base_web/layout-optim/talk-to-lawyer-revamp/news-media2.jpg",
      tag: "The News Minute",
      tagColor: "bg-pink-600",
      text: "LegalKart.com launches legal consultation in 8 Indian languages",
    },
    {
      image: "https://www.legalkart.com/frontend/client_base_web/layout-optim/talk-to-lawyer-revamp/news-media3.jpg",
      tag: "Legal Reader",
      tagColor: "bg-green-600",
      text: "Instant Legal Consultation on LegalKart’s 24×7 Talk Now Technology",
    },
    {
      image: "https://www.legalkart.com/frontend/client_base_web/layout-optim/talk-to-lawyer-revamp/news-media4.jpg",
      tag: "Silicon India",
      tagColor: "bg-purple-600",
      text: "Language is no more a barrier for taking instant legal advice with LegalKart.com",
    },
  ];


// just Law Advantages

   const advantages = [
    {
      icon: <PhoneCall className="text-purple-600 w-6 h-6" />,
      title: "Talk in your own Language",
      description:
        "Hindi, English, Marathi, Tamil, Telugu, Kannada, Malayalam, Bengali",
    },
    {
      icon: <ShieldCheck className="text-purple-600 w-6 h-6" />,
      title: "Secure and Confidential",
      description: "Your call is confidential & secure on our network",
    },
    {
      icon: <Users className="text-purple-600 w-6 h-6" />,
      title: "Consult multiple lawyers",
      description: "Discuss matters with different lawyers",
    },
  ];


//FAQSection
  const faqs = [
    {
      question: "What is Online Legal Consultation?",
      answer: "Online Legal consultation or online Lawyer consultation is a method to connect Users and Lawyers virtually. It is a convenient and easy way to get online Lawyer advice using LegalKart app.",
    },
    {
      question: "Are your online Lawyers qualified?",
      answer: "Yes, all our online Lawyers are highly qualified and experienced professionals.",
    },
    {
      question: "What happens if I don't get a response from a Lawyer?",
      answer: "If you don't receive a response, our support team will assist you in finding an alternative solution.",
    },
    {
      question: "How do I start online consultation with Lawyer on LegalKart?",
      answer: "You can start by signing up on LegalKart, selecting a Lawyer, and scheduling a consultation.",
    },
    {
      question: "Is online Lawyer consultation safe and secured on LegalKart?",
      answer: "Yes, all consultations are fully private and secured with advanced encryption.",
    },
  ];
  


  // Expert Areas Data
  const expertCards = [
    { img: "https://www.legalkart.com/frontend/client_base_web/layout-optim/talk-to-lawyer-revamp/buying-property.webp", text: "Buying property?" },
    { img: "https://www.legalkart.com/frontend/client_base_web/layout-optim/talk-to-lawyer-revamp/cheque-bounced.webp", text: "Cheque bounced?" },
    { img: "https://www.legalkart.com/frontend/client_base_web/layout-optim/talk-to-lawyer-revamp/startup-business.webp", text: "Starting a business?" },
    { img: "https://www.legalkart.com/frontend/client_base_web/layout-optim/talk-to-lawyer-revamp/blackmailed-online.webp", text: "Blackmailed online?" },
    { img: "https://www.legalkart.com/frontend/client_base_web/layout-optim/talk-to-lawyer-revamp/blackmailed-online.webp", text: "Family matters?" },
    { img: "https://www.legalkart.com/frontend/client_base_web/layout-optim/talk-to-lawyer-revamp/child-custody.webp", text: "Child custody?" },
    { img: "https://www.legalkart.com/frontend/client_base_web/layout-optim/talk-to-lawyer-revamp/blackmailed-online.webp", text: "?" },
    { img: "https://www.legalkart.com/frontend/client_base_web/layout-optim/talk-to-lawyer-revamp/insurance-claim-rejected.webp", text: "Insurance claim rejected?" },
  ];
  const visibleExperts = expertCards.slice(expertStart, expertStart + 4);

  // State for Lawyer Slider
  const [lawyerStart, setLawyerStart] = useState(0);
  const visibleCount = 3;
  const lawyers = [
    { name: "Yo***h Va****a", img: "https://images.pexels.com/photos/16144348/pexels-photo-16144348/free-photo-of-portrait-of-an-elegant-fashionable-woman-in-city.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2", expertise: "Civil MattersCyber Crime +5 more", rating: 4.9, reviews: 44, experience: "9 years of Experience", languages: "English, Hindi", rate: "Rs.42/min" },
    { name: "Mi***d Aw****i", img: "https://images.pexels.com/photos/14634929/pexels-photo-14634929.jpeg", expertise: "Debt Recovery Tribunal Matters Divorce & Child Custody +22 more", rating: 4.8, reviews: 2841, experience: "15 years of Experience", languages: "English, Hindi", rate: "Rs.31/min" },
    { name: "Dr****d Ku**r", img: "https://images.pexels.com/photos/14634927/pexels-photo-14634927.jpeg", expertise: "Employment Issues Startup, ESOPs, legal fund raising +5 more", rating: 4.8, reviews: 756, experience: "17 years of Experience", languages: "English, Hindi", rate: "Rs.91/min" },
    { name: "Dr****d Ku**r", img: "https://images.pexels.com/photos/5906433/pexels-photo-5906433.jpeg", expertise: "Employment Issues Startup, ESOPs, legal fund raising +5 more", rating: 4.8, reviews: 756, experience: "17 years of Experience", languages: "English, Hindi", rate: "Rs.91/min" },
    { name: "Dr****d Ku**r", img: "https://images.pexels.com/photos/14634927/pexels-photo-14634927.jpeg", expertise: "Employment Issues Startup, ESOPs, legal fund raising +5 more", rating: 4.8, reviews: 756, experience: "17 years of Experience", languages: "English, Hindi", rate: "Rs.91/min" },
    { name: "Dr****d Ku**r", img: "https://images.pexels.com/photos/14634927/pexels-photo-14634927.jpeg", expertise: "Employment Issues Startup, ESOPs, legal fund raising +5 more", rating: 4.8, reviews: 756, experience: "17 years of Experience", languages: "English, Hindi", rate: "Rs.91/min" },
  ];
  const visibleLawyers = lawyers.slice(lawyerStart, lawyerStart + visibleCount);

  // Handler Functions
  const handlePrevExpert = () => setExpertStart(Math.max(0, expertStart - 1));
  const handleNextExpert = () => setExpertStart(Math.min(expertCards.length - 4, expertStart + 1));
  const handlePrevLawyer = () => setLawyerStart(Math.max(0, lawyerStart - 1));
  const handleNextLawyer = () => setLawyerStart(Math.min(lawyers.length - visibleCount, lawyerStart + 1));

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Consultation Section */}
      <div className="flex flex-col md:flex-row justify-center">
        <div className="p-6 w-full md:w-2/3">
          <h1 className="text-5xl font-bold text-gray-900 mb-2">Online Lawyer Consultation</h1>
          <h2 className="text-2xl text-gray-600">Anytime Anywhere</h2>
          <p className="text-blue-600 mt-2">Legal Consultation Starts from ₹31/min</p>
          <div className="flex items-center mt-6">
            <img src="https://www.legalkart.com/frontend/client_base_web/layout-optim/talk-to-lawyer-revamp/lawyer-onilne1.jpg" alt="Lawyer" className="rounded-full mr-2" />
            <img src="https://www.legalkart.com/frontend/client_base_web/layout-optim/talk-to-lawyer-revamp/lawyer-onilne3.jpg" alt="Lawyer" className="rounded-full -ml-4" />
            <img src="https://www.legalkart.com/frontend/client_base_web/layout-optim/talk-to-lawyer-revamp/lawyer-onilne3.jpg" alt="Lawyer" className="rounded-full -ml-3" />
            <span className="text-green-600">+174 Lawyers are online</span>
          </div>
          <button className="mt-6 bg-[#FF9B00] text-white px-6 py-2 rounded-lg">Consult now</button>
          <div className="flex items-center mt-6 text-gray-500">
            <span className="mr-2">👨‍⚖️ Experienced Lawyers</span>
            <span className="mr-2">🔒 Secure Calls</span>
            <span>⏰ 24/7</span>
          </div>
          <div className="relative">
            <img
              src="https://www.legalkart.com/frontend/client_base_web/layout-optim/home-revamp/images/full-refund.svg"
              alt="Full Refund"
              className="absolute bottom-2 right-0 w-24 h-24 opacity-80 mr-100"
              style={{ transform: 'translate(50%, -50%)' }}
            />
            <span className="absolute bottom-2 right-4 ml-20 text-red-500 bg-blue-300 px-1 rounded">info</span>
          </div>
        </div>
      </div>

      {/* Expert Areas Section */}
      <div className="max-w-7xl mx-auto p-6 mt-20">
        <div className="flex flex-col items-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900">100+ Legal Expert areas</h2>
            <p className="text-blue-600 mt-2">Consult with experienced Lawyers across expert areas</p>
          </div>
          <div className="flex items-center justify-center mt-6">
            <button
              className="text-gray-500 hover:text-gray-700 px-2"
              onClick={handlePrevExpert}
              disabled={expertStart === 0}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
              </svg>
            </button>
            <div className="flex space-x-8">
              {visibleExperts.map((card, idx) => (
                <div key={idx} className={`p-4 rounded-lg w-48 text-center ${idx < 2 ? 'bg-yellow-50' : 'bg-blue-100'}`}>
                  <img src={card.img} alt={card.text} className="mx-auto mb-2" />
                  <p className={idx < 2 ? "text-gray-700" : "text-blue-700"}>{card.text}</p>
                  <button className="mt-3 bg-[#FF9B00] text-white px-4 py-1 rounded-lg w-full border border-[#FF9B00]">Consult now</button>
                </div>
              ))}
            </div>
            <button
              className="text-gray-500 hover:text-gray-700 px-2"
              onClick={handleNextExpert}
              disabled={expertStart >= expertCards.length - 4}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Lawyer Profiles Slider */}
      <div className="max-w-7xl mx-auto p-6 mt-20">
        <div className="flex flex-col items-center ">
          <div className="flex items-center justify-center mt-6">
            <button
              className="text-gray-500 hover:text-gray-700 px-2"
              onClick={handlePrevLawyer}
              disabled={lawyerStart === 0}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
              </svg>
            </button>
            <div className="overflow-hidden w-[70rem]">
              <div
                className="flex space-x-8 transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${lawyerStart * (208 + 32)}px)` }}
              >
                {lawyers.map((lawyer, idx) => (
                  <div key={idx} className="bg-white p-4 rounded-lg w-48 text-center shadow-lg shrink-0 w-90">
                    <p className="text-gray-500 text-sm mb-1">{lawyer.name}</p>
                    <img src={lawyer.img} alt="Lawyer" className="mx-auto mb-2 rounded-full bg-gray-300" style={{ width: 80, height: 80 }} />
                    <p className="text-gray-700">{lawyer.expertise}</p>
                    <div className="flex items-center justify-center mt-2">
                      <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                      </svg>
                      <span className="text-yellow-400 ml-1">{lawyer.rating} | {lawyer.reviews} reviews</span>
                    </div>
                    <p className="text-gray-600 mt-1">{lawyer.experience}</p>
                    <p className="text-gray-600">{lawyer.languages}</p>
                    <p className="text-gray-700 mt-2">{lawyer.rate}</p>
                    <div className="flex justify-center mt-2 space-x-2">
                      <button className="text-green-500 hover:text-green-700">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                        </svg>
                      </button>
                      <button className="text-green-500 hover:text-green-700">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276a1 1 0 010 1.78l-4.553 2.276a1 1 0 01-1.183-.067l-4.427-3.554a1 1 0 010-1.646l4.427-3.554a1 1 0 011.183.067z"></path>
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553 2.276a1 1 0 010-1.78l-4.553-2.276a1 1 0 01-1.183.067l-4.427 3.554a1 1 0 010 1.646l4.427 3.554a1 1 0 011.183-.067z"></path>
                        </svg>
                      </button>
                    </div>
                    <p className="text-gray-500 mt-1">Call charges</p>
                  </div>
                ))}
              </div>
            </div>
            <button
              className="text-gray-500 hover:text-gray-700 px-2"
              onClick={handleNextLawyer}
              disabled={lawyerStart >= lawyers.length - visibleCount}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
              </svg>
            </button>
          </div>

          
        </div>
      </div>

{/* payment section */}
    <section className="bg-white shadow-lg rounded-xl p-6 max-w-md mx-auto mt-20">
      {/* Dropdowns */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <select className="border rounded-lg p-2 w-full">
          <option>Select problem type</option>
          <option>Divorce & Child Custody</option>
          <option>Property & Real Estate</option>
          <option>Cheque Bounce & Money Recovery</option>
          <option>Employment Issues</option>
          <option>Consumer Protection</option>
          <option>Civil Matters</option>
          <option>Cyber Crime</option>
          <option>Company & Start-Ups</option>
          <option>Other Legal Problem</option>
          <option>Criminal Matter</option>
          <option>MSME Recovery, MSME related matter.</option>
          <option>RERA Consultation</option>
          <option>Muslim Law</option>
          <option>DEBT RECOVERY TRIBUNA MATTERS</option>
          <option>Banking loan Recovery issues, Bank account freeze</option>
          <option>Select problem type</option>
          <option>Select problem type</option>
          <option>Select problem type</option>
          <option>Select problem type</option>
          <option>Select problem type</option>
          <option>Select problem type</option>
          <option>Select problem type</option>
          <option>Select problem type</option>
          <option>Select problem type</option>
          <option>Select problem type</option>
          <option>Select problem type</option>
          <option>Select problem type</option>
          <option>Select problem type</option>
        </select>
        <select className="border rounded-lg p-2 w-full">
          <option>Select language</option>
          <option>English</option>
          <option>Hindi</option>
          <option>Telugu</option>
          <option>Assamese</option>
          <option>Kannada</option>
          <option>Marathi</option>
          <option>Odia</option>
          <option>Bangali</option>
          <option>Tamil</option>
          <option>Malayalam</option>
          <option>Gujrati</option>
        </select>
      </div>

      {/* Price */}
      <h2 className="text-3xl font-bold text-center">₹{selected}</h2>
      <p className="text-center text-blue-600 underline cursor-pointer">(+ GST)</p>
      <p className="text-center text-gray-600 mt-2">
        To consult Lawyers, add Just Law Cash <br /> To your wallet
      </p>

      {/* Plans */}
      <div className="grid grid-cols-2 gap-4 mt-6">
        {plans.map((plan) => (
          <div
            key={plan.price}
            onClick={() => setSelected(plan.price)}
            className={`relative p-4 border rounded-lg flex items-center justify-center cursor-pointer transition-all duration-200
              ${selected === plan.price ? "border-blue-500 bg-blue-50" : "border-gray-300"}`}
          >
            <span className="text-xl font-bold">₹{plan.price}</span>
            {plan.recommended && (
              <span className="absolute -top-3 left-2 bg-orange-500 text-white text-xs px-2 py-1 rounded-md">
                Recommended
              </span>
            )}
            {selected === plan.price && (
              <span className="absolute top-2 right-2 bg-blue-500 text-white w-5 h-5 flex items-center justify-center rounded">
                ✓
              </span>
            )}
          </div>
        ))}
      </div>

      {/* Note */}
      <p className="text-xs text-orange-600 mt-4 text-center">
        *Just Law Cash is valid for 365 days
      </p>

      {/* Button */}
      <button className="w-full mt-4 bg-[#FF9B00] text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition">
        Buy now
      </button>

      {/* Payment Methods */}
      <div className="flex justify-center gap-3 mt-6 flex-wrap">
        <img src="https://img.icons8.com/color/48/visa.png" alt="Visa" className="h-6" />
        <img src="https://img.icons8.com/color/48/mastercard.png" alt="MasterCard" className="h-6" />
        <img src="https://img.icons8.com/color/48/maestro.png" alt="Maestro" className="h-6" />
        <img src="https://img.icons8.com/color/48/google-pay-india.png" alt="GPay" className="h-6" />
        <img src="https://img.icons8.com/color/48/paytm.png" alt="Paytm" className="h-6" />
        <img src="https://img.icons8.com/color/48/amex.png" alt="Amex" className="h-6" />
        <img src="https://img.icons8.com/color/48/phone-pe.png" alt="PhonePe" className="h-6" />
      </div>
    </section>


{/* video section */}

          <section className="bg-gray-50 p-6 rounded-lg mt-20">
      {/* Heading */}
      <h2 className="text-2xl font-bold mb-6">How it works?</h2>

      {/* Video with background image */}
      <div className="mb-6 relative w-full h-64 md:h-120 rounded-lg overflow-hidden">
       <img
          src="https://i.ytimg.com/vi/oiuGY99oMHk/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGFggZShiMA8=&rs=AOn4CLCPE8gAl1rXIB5hzwi-YhiIzUXqAA"
          alt="Video background"
          className="absolute inset-0 w-full h-full object-cover"
        /> 
        <iframe
          className="relative w-full h-full"
          src="https://www.youtube.com/embed/oiuGY99oMHk"
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>

      {/* Steps */}
      <div className="grid grid-cols-3 md:grid-cols-1 gap-6 text-center">
        <div className="bg-gray-50 p-6 rounded-lg shadow-sm flex flex-col items-center">
          <img
            src="https://img.icons8.com/ios-filled/50/000000/law.png"
            alt="Problem Area"
            className="mb-4"
          />
          <p className="font-medium">Select a Problem area</p>
        </div>

        <div className="bg-gray-50 p-6 rounded-lg shadow-sm flex flex-col items-center">
          <img
            src="https://img.icons8.com/ios-filled/50/000000/money-bag-euro.png"
            alt="Buy Cash"
            className="mb-4"
          />
          <p className="font-medium">Buy Legalkart Cash</p>
        </div>

        <div className="bg-gray-50p-6 rounded-lg shadow-sm flex flex-col items-center">
          <img
            src="https://img.icons8.com/ios-filled/50/000000/conference-call.png"
            alt="Choose Expert"
            className="mb-4"
          />
          <p className="font-medium">
            Choose the best expert to consult after successful payment
          </p>
        </div>
      </div>
    </section>


{/* Trusted by users from over 80 countries */}
 <section className="bg-purple-100 p-8 rounded-lg mt-20">
      {/* Heading */}
      <h2 className="text-2xl md:text-3xl font-bold mb-2">
        Trusted by users from over 80 countries
      </h2>
      <p className="text-gray-700 mb-8">
        Millions benefited with online consultation on Just Law
      </p>

      {/* Stats */}
      <div className="grid grid-cols-3 md:grid-cols-1 gap-6 text-center">
        <div>
          <h3 className="text-3xl font-bold">730K+</h3>
          <p className="text-gray-600">Completed calls with Lawyers</p>
        </div>
        <div>
          <h3 className="text-3xl font-bold">24/7</h3>
          <p className="text-gray-600">Positive Lawyer Calls</p>
        </div>
        <div>
          <h3 className="text-3xl font-bold">4.8/5</h3>
          <p className="text-gray-600">Average expert lawyer star rating</p>
        </div>
      </div>
    </section>


{/* just law advantages */}
<section className="bg-purple-50 p-6 rounded-lg mt-20">
      <h2 className="text-2xl font-bold mb-6">Just Law Advantage</h2>

      <div className="flex flex-col gap-4">
        {advantages.map((adv, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow p-4 flex items-start gap-4"
          >
            <div className="bg-purple-100 p-3 rounded-full">{adv.icon}</div>
            <div>
              <h3 className="font-bold">{adv.title}</h3>
              <p className="text-gray-600 text-sm">{adv.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>

{/* media News */}
  <section className="bg-white p-6 rounded-lg">
      <h2 className="text-2xl font-bold mb-6">
        Just Law “Talk To Lawyer” in News & Media
      </h2>

      <div className="flex flex-col gap-6">
        {newsItems.map((item, index) => (
          <div key={index} className="flex items-center gap-4 border-b pb-4">
            <img
              src={item.image}
              alt={item.tag}
              className="w-32 h-20 rounded-lg object-cover"
            />
            <div>
              <span
                className={`${item.tagColor} text-white text-xs px-3 py-1 rounded-full`}
              >
                {item.tag}
              </span>
              <p className="mt-2 font-medium text-gray-800">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>

{/* Benefits For CConsultation */}
<section className="py-12 bg-white">
      <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Benefits of Online Consultation</h2>
      <div className="flex justify-center gap-8">
        <div className="bg-gray-50 p-6 rounded-lg shadow-md w-64 text-center transition-all duration-300 hover:bg-gray-100 hover:shadow-lg hover:scale-105">
          <h3 className="text-xl font-semibold text-gray-700 mb-2">01</h3>
          <h4 className="text-lg font-medium text-gray-800">Consult Experienced Lawyers 24x7</h4>
          <p className="text-gray-600 mt-2">Connect instantly through Audio calls or High Quality Internet calls with an experienced lawyer 24x7</p>
        </div>
        <div className="bg-gray-50 p-6 rounded-lg shadow-md w-64 text-center transition-all duration-300 hover:bg-gray-100 hover:shadow-lg hover:scale-105">
          <h3 className="text-xl font-semibold text-gray-700 mb-2">02</h3>
          <h4 className="text-lg font-medium text-gray-800">Convenient and Easy</h4>
          <p className="text-gray-600 mt-2">Start an instant consultation with the expert Lawyer</p>
        </div>
        <div className="bg-gray-50 p-6 rounded-lg shadow-md w-64 text-center transition-all duration-300 hover:bg-gray-100 hover:shadow-lg hover:scale-105">
          <h3 className="text-xl font-semibold text-gray-700 mb-2">03</h3>
          <h4 className="text-lg font-medium text-gray-800">100% Safe Consultations</h4>
          <p className="text-gray-600 mt-2">Be assured that your online consultation will be fully private and secured.</p>
        </div>
      </div>
    </section>

    {/* Frequently asked questions */}
<section className=" py-12 bg-red-50 ">
      <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Frequently asked questions</h2>
      <div className="max-w-3xl mx-auto">
        {faqs.map((faq, index) => (
          <div key={index} className="mb-4">
            <button
              className="w-full text-left p-4 bg-white rounded-lg shadow-md flex justify-between items-center focus:outline-none"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <span className="text-lg font-medium text-gray-800">{faq.question}</span>
              <span>{openIndex === index ? '▼' : '▶'}</span>
            </button>
            {openIndex === index && (
              <div className="p-4 bg-gray-100 text-gray-600">{faq.answer}</div>
            )}
          </div>
        ))}
      </div>
    </section>

{/* <section className="bg-black text-white text-center py-10 -mr-35 -ml-37 mt-20 ">
      <h2 className="text-2xl md:text-3xl font-bold">
        Do not delay your legal concern
      </h2>
      <p className="text-sm md:text-base mb-4">
        Consult with India's Best Legal minds
      </p>
      <button className="bg-white text-black px-6 py-2 rounded-md hover:bg-gray-200">
        Consult Now
      </button>
    </section> */}

    <section className="-mr-35 -ml-37 mt-20">
  <CallToAction />
  </section>

  </div>
  );
}

export default TalkToLawyer;