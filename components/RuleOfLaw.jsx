import React from 'react';

const RuleOfLaw = () => {
  const [activeSection, setActiveSection] = React.useState('OUR MISSION');

  const items = [
    {
      text: "OUR MISSION",
      svg: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-10 h-10"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7l3-7z" />
        </svg>
      ),
    },
    {
      text: "OUR PURPOSE",
      svg: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-10 h-10"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M12 3v18m9-9H3" />
          <circle cx="9" cy="9" r="2" />
          <circle cx="15" cy="15" r="2" />
        </svg>
      ),
    },
    {
      text: "OUR FOUNDATION",
      svg: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-10 h-10"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M17 20h5V10l-7-7H4a2 2 0 00-2 2v15h5v-6h10v6z" />
        </svg>
      ),
    },
    {
      text: "OUR CUSTOMERS",
      svg: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-10 h-10"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M17 21v-2a4 4 0 00-3-3.87M9 21v-2a4 4 0 013-3.87m0-7.13a4 4 0 110 8 4 4 0 010-8z" />
        </svg>
      ),
    },
  ];

   const featureItems = [
    {
      title: "Using Information & Technology",
      desc: "Learn more about how we’re using information, technology, and data analytics to support the rule of law.",
      svg: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-12 h-12 mx-auto text-red-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 010 2.33l-2.12 2.12a1.65 1.65 0 01-2.33 0l-1.1-1.1a1.65 1.65 0 010-2.33l.59-.59M4.6 9a1.65 1.65 0 010-2.33L6.72 4.6a1.65 1.65 0 012.33 0l1.1 1.1a1.65 1.65 0 010 2.33l-.59.59" />
        </svg>
      ),
    },
    {
      title: "Building Awareness",
      desc: "Find out how we are empowering a global dialogue about the rule of law and providing education and training.",
      svg: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-12 h-12 mx-auto text-red-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M12 3v18m9-9H3" />
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      ),
    },
    {
      title: "Engaging in Strategic Partnerships",
      desc: "See more about our collaborative partnerships with customers, governments, non-profits, and intergovernmental organizations.",
      svg: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-12 h-12 mx-auto text-red-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M18 8a6 6 0 00-12 0c0 7 6 11 6 11s6-4 6-11z" />
          <path d="M12 8v4l3 3" />
        </svg>
      ),
    },
  ];

   const pillars = [
    "Innovation",
    "Collaboration",
    "Integrity",
    "Excellence",
  ];

  return (
    <>
    <section
      className="w-full py-12 relative overflow-hidden h-71"
      style={{
        backgroundImage:
          "url('https://www.lexisnexis.in/images/advancing-the-rule-of-law.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 "></div>
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="flex items-center">     
        </div>
      </div>
    </section>

<section className="w-full py-4 bg-gray-50 text-black">
      <div className="max-w-7xl mx-auto px-4">
        <nav className="flex items-center space-x-2 text-sm">
          <a href="/" className="hover:text-[#FF9B00]">
            Home
          </a>
          <span className="text-gray-400">&gt;</span>
          <a href="/about-us" className="hover:text-[#FF9B00]">
            About Us
          </a>
          <span className="text-gray-400">&gt;</span>
          <span className="text-black">Our Company</span>
        </nav>
      </div>
    </section>


    <section className="h-120 flex items-center justify-center bg-white py-16 px-4 ">
      <div className="max-w-3xl text-center mt-20">
        <h2 className="text-4xl font-bold text-gray-800 mb-8">The Rule of Law</h2>
        <p className="text-gray-600 mb-6 leading-relaxed">
          The rule of law is the principle defining that no one is above the law. We support the principle that is intended to safeguard both
          dictatorships and anarchy. Our business is driven by the same vision and we focus on advancing the rule of law so we can contribute to
          building a peaceful and prosperous society.
        </p>
        <p className="text-gray-600 mb-6 leading-relaxed">
          For any rule of law to be effective, there must be equality under the law, transparency of the law, an independent judiciary, and access
          to legal remedies. However, about 57% of the world’s population lives outside the shelter of the law which means close to five billion
          people are struggling for basic, human rights on a daily basis.
        </p>
      </div>
    </section>


 <div className="flex justify-center items-center py-10 bg-white">
      <div className="grid grid-cols-4  w-3/4">
        {items.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center text-center relative"
          >
            {/* Icon */}
            <div className="text-gray-500 hover:text-red-500 transition-colors duration-300">
              {item.svg}
            </div>
            {/* Text */}
            <p
              className="mt-2 text-sm font-medium tracking-wide cursor-pointer"
              onClick={() => setActiveSection(item.text)}
            >
              {item.text}
            </p>
            {/* Divider */}
            {index !== items.length - 1 && (
              <div className="absolute right-0 top-1/2 h-12 border-r border-gray-300 transform -translate-y-1/2" />
            )}
          </div>
        ))}
      </div>
    </div>
    {activeSection === 'OUR MISSION' && (
      <section className="bg-gray-100 py-12 h-110">
        <div className="grid grid-cols-2 md:grid-cols-2 gap-6 mt-15 border-ivvpx solid black ">
          <div className="w-full ml-20">
            <video
              className="w-150 h-60"
              controls
              src="https://www.w3schools.com/html/mov_bbb.mp4"
            >
              Your browser does not support the video tag.
            </video>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h2>
            <p className="text-gray-600 mr-20">
              We are committed to the mission of advancing the rule of law around the world. Combining our amazing content, technology, and expertise, we value the opportunity that we've got to shape a more just world for opportunities, our customers, our communities, and the people around us. We understand the responsibility of giving back to society and hence our motto of building peace and prosperity in society remains at the center of what we do.
            </p>
          </div>
        </div>
      </section>
    )}
    {activeSection === 'OUR PURPOSE' && (
      <section className="bg-gray-100 py-12 h-110">
        <div className="grid grid-cols-2 md:grid-cols-2 gap-6 mt-15 border-ivvpx solid black ">
          <div className="w-full ml-20">
            <video
              className="w-150 h-60"
              controls
              src="https://www.w3schools.com/html/movie.mp4"
            >
              Your browser does not support the video tag.
            </video>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Purpose</h2>
             
            <p className="text-gray-600 mr-20">
              Our purpose is to advance the rule of law around the world. Publishing laws and enabling access to justice is at our core. Each time we document a case, release a decision tool or support the development of a legal infrastructure, we’re working to expand the umbrella protection of the rule of law.
            </p>
          </div>
        </div>
      </section>
    )}
    {activeSection === 'OUR CUSTOMERS' && (
      <section className="bg-gray-100 py-12 h-110">
        <div className="grid grid-cols-2 md:grid-cols-2 gap-6 mt-15 border-ivvpx solid black ">
          <div className="w-full ml-20">
            <video
              className="w-150 h-60"
              controls
              src="https://www.w3schools.com/html/mov_bbb.mp4"
            >
              Your browser does not support the video tag.
            </video>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">OUR CUSTOMERS</h2>
            <p className="text-gray-600 mr-20">
              Our customers are at the heart of everything we do. We strive to provide them with the best legal resources, support, and technology to help them succeed. Their trust and satisfaction drive our commitment to excellence and innovation.
            </p>
          </div>
        </div>
      </section>
    )}
   

      {activeSection === 'OUR FOUNDATION' && (
        <section className="bg-gray-100 py-12 h-110">
          <div className="grid grid-cols-2 md:grid-cols-2 gap-6 mt-15 border-ivvpx solid black ">
            <div className="w-full ml-20">
              <video
                className="w-150 h-60"
                controls
                src="https://www.w3schools.com/html/mov_bbb.mp4"
              >
                Your browser does not support the video tag.
              </video>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">OUR FOUNDATION</h2>
              <p className="text-gray-600 mr-20">
                We are committed to building a strong foundation for the rule of law. Our foundation is based on integrity, transparency, and a commitment to justice for all. Through our work, we strive to create lasting impact and support communities in need.
              </p>
            </div>
          </div>
        </section>
      )}
      {activeSection === 'OUR FOUNDATION' && (
        <section className="bg-gray-100 py-12 h-110">
          <div className="grid grid-cols-2 md:grid-cols-2 gap-6 mt-15 border-ivvpx solid black ">
            <div className="w-full ml-20">
              <video
                className="w-150 h-60"
                controls
                src="https://www.w3schools.com/html/mov_bbb.mp4"
              >
                Your browser does not support the video tag.
              </video>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">OUR CUSTOMERS</h2>
              <p className="text-gray-600 mr-20">
                We are committed to understanding and serving our customers. Their needs and challenges drive our mission to advance the rule of law. By providing innovative solutions and support, we empower our customers to make a positive impact in their communities.
              </p>
            </div>
          </div>
        </section>
      )}
       <section className="py-16 bg-white text-center">
      {/* Heading */}
      <h2 className="text-3xl font-bold text-gray-900">Advancing Every Day</h2>
      <p className="mt-4 text-gray-600 max-w-3xl mx-auto leading-relaxed">
        All our energies, people, processes, vision, customer interactions, and
        day-to-day business operations are synced with a common goal of
        advancing the rule of law around the world. We are committed to actively
        advancing the rule of law through our daily operations, and ensure it
        happens without fail.
      </p>

      {/* Features */}
      <div className="grid grid-cols-3 md:grid-cols-3 gap-10 mt-16 max-w-6xl mx-auto ">
        {featureItems.map((item, index) => (
          <div key={index} className="text-center">
            {item.svg}
            <h3 className="mt-4 text-lg font-semibold text-gray-800">
              {item.title}
            </h3>
            <p className="mt-2 text-gray-600 text-sm leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>

     <section className="bg-[#FF9B00] text-white py-16 px-6 text-center">
      {/* Heading */}
      <h2 className="text-3xl font-bold">Our Core Equation</h2>
      <p className="mt-4 max-w-3xl mx-auto text-lg leading-relaxed">
        These are the four key pillars that drive our vision and guide us toward 
        building a better and sustainable future for all.
      </p>

      {/* Equation */}
      <div className="flex flex-wrap justify-center items-center gap-4 mt-12 text-xl md:text-2xl font-medium">
        {pillars.map((pillar, index) => (
          <React.Fragment key={index}>
            <span className="whitespace-pre">{pillar}</span>
            {index !== pillars.length - 1 && <span className="text-2xl">+</span>}
          </React.Fragment>
        ))}
      </div>

      {/* Divider */}
      <div className="border-t border-white/50 max-w-4xl mx-auto mt-6"></div>

      {/* Result */}
      <p className="mt-6 text-2xl md:text-3xl font-semibold">
        = The Rule of Law
      </p>

      {/* Footer Logo placeholder */}
      <div className="flex justify-center md:justify-end max-w-6xl mx-auto mt-8">
        <span className="text-sm opacity-80">© YourCompany</span>
      </div>
    </section>
    </>
  );
};

export default RuleOfLaw;