// Recent Case Studies Section
import React, { useState } from "react";
import styled from 'styled-components';

const AnimatedButton = ({ text = "Read More" }) => {
  return (
    <StyledWrapper>
      <button>
        <p>{text}</p>
      </button>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  button {
    padding: 0;
    margin: 0;
    border: none;
    background: none;
    cursor: pointer;
  }

  button {
    --primary-color: #6b7280;
    --hovered-color: #FF9B00;
    position: relative;
    display: flex;
    font-weight: 600;
    font-size: 14px;
    align-items: center;
  }

  button p {
    margin: 0;
    position: relative;
    font-size: 14px;
    color: var(--primary-color);
    overflow: hidden;
  }

  button::after {
    position: absolute;
    content: "";
    width: 0;
    left: 0;
    bottom: -4px;
    background: var(--hovered-color);
    height: 2px;
    transition: 0.3s ease-out;
  }

  button p::before {
    position: absolute;
    content: "${props => props.text || 'Read More'}";
    width: 0%;
    left: 0;
    top: 0;
    color: var(--hovered-color);
    overflow: hidden;
    transition: 0.4s ease-out;
    white-space: nowrap;
  }

  button:hover::after {
    width: 100%;
  }

  button:hover p::before {
    width: 100%;
  }
`;

export default function RecentCaseStudies() {
  const [activeTab, setActiveTab] = useState("Vehicle Accident");

  const cases = [
    {
      title: "Car Accident Insurance Critical Case",
      category: "Vehicle Accident",
      image: "https://themewagon.github.io/justlaw/assets/img/legal/legal_1.png",
    },
    {
      title: "Legal Separation & Divorce Case",
      category: "Health Law",
      image: "https://themewagon.github.io/justlaw/assets/img/legal/legal_2.png",
    },
    {
      title: "Boys Case Study Critical Family Case",
      category: "Insurance Law",
      image: "https://themewagon.github.io/justlaw/assets/img/legal/legal_3.png",
    },
    
  ];

  // Find the case that matches the active tab
  const activeCaseIndex = cases.findIndex(caseItem => caseItem.category === activeTab);
  
  // If we found a matching case, move it to the front, otherwise keep original order
  const displayCases = activeCaseIndex !== -1 
    ? [cases[activeCaseIndex], ...cases.filter((_, index) => index !== activeCaseIndex)]
    : cases;

  const tabs = ["Vehicle Accident", "Health Law", "Insurance Law", "Bankruptcy"];

  return (
    <section className="pt-20 pb-16 mb-15">
      {/* Section Heading */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-[#0b1a33]">
          Recent Case Studies
        </h2>
         {/* Red Double Underline */}
    <div className="mb-10">
      {/* Red line */}
      <div className="w-20 h-[3px] bg-[#FF9B00] mx-auto relative mt-7">
        {/* Small white bar moving */}
        <span className="absolute top-0 left-0 h-full w-3 bg-white animate-slide"></span>
      </div>
    </div>

        {/* Category Tabs */}
        <div className="flex justify-center mt-6 space-x-6">
          {tabs.map((tab, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(tab)}
              className={`${
                activeTab === tab
                  ? "text-[#FF9B00] border-b-2 border-[#FF9B00]"
                  : "text-gray-500"
              } hover:text-[#FF9B00] transition-colors duration-300 pb-2 font-medium`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Case Grid */}
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
        {displayCases.map((item, idx) => (
          <div
            key={`${item.category}-${idx}`}
            className="bg-white shadow hover:shadow-lg transition group"
          >
            {/* Image */}
            <div className="relative overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-64 object-cover transform transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute bottom-3 left-auto right-3 bg-white px-3 py-1 text-sm font-semibold shadow">
                {item.category}
              </span>
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="font-bold text-lg text-[#0b1a33] mb-2">
                {item.title}
              </h3>
              <p className="text-gray-500 text-sm mb-4">
                Lorem ipsum dolor sit amet, tetur adipiscing elit, sed do
                eiusmodmpor incididunt ut labore.
              </p>
              <AnimatedButton text="Read More" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
