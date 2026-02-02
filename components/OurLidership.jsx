import React from 'react';

const OurLeadership = () => {
const leaders = [
    {
      img: "https://www.lexisnexis.in/images/Gaythri-raman.jpg", 
      name: "GAYTHRI RAMAN",
      title: "Managing Director",
      desc: "India & Southeast Asia",
    },
    {
      img: "https://www.lexisnexis.in/images/vinaya-Kumar.jpg",
      name: "VINAYA KUMAR",
      title: "Director",
      desc: "Finance",
    },
    {
      img: "https://www.lexisnexis.in/images/manishan-Shandil.jpg",
      name: "MANISHAN SHANDIL",
      title: "Director",
      desc: "Content Engineering & Fabrication, APAC",
    },
    {
      img: "https://www.lexisnexis.in/images/mahendra-Chaturvedi.jpg",
      name: "MAHENDRA CHATURVEDI",
      title: "Director",
      desc: "Sales",
    },
    {
      img: "https://www.lexisnexis.in/images/neeraj-Prabhakar.jpg",
      name: "NEERAJ PRABHAKARR",
      title: "Director",
      desc: "HR India & Talent Lead, Asia",
    },
  ];


  return (
    <>
      <section className="w-full bg-gray-100 border-t border-gray-300">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <nav className="text-sm flex items-center space-x-2">
            <a href="/" className="text-red-600 hover:underline">
              Home
            </a>
            <span className="text-red-500">»</span>
            <a href="/about" className="text-gray-800 hover:underline">
              About Us
            </a>
            <span className="text-red-500">»</span>
            <span className="text-gray-800">Our Company</span>
          </nav>
        </div>
      </section>


     <section className="w-full py-16 px-6 bg-white">
      <div className="max-w-6xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-3xl font-semibold text-gray-900 mb-12">
          LexisNexis Local Leadership Team
        </h2>

        {/* Grid Layout */}
        <div className="grid grid-cols-3 gap-12">
          {/* Top Row (3 Members) */}
          {leaders.slice(0, 3).map((leader, index) => (
            <div key={index} className="flex flex-col items-center ">
              <img
                src={leader.img}
                alt={leader.name}
                className="w-28 h-28 rounded-full object-cover mb-4 shadow-md"
              />
              <h3 className="font-semibold text-gray-900 uppercase">
                {leader.name}
              </h3>
              <p className="text-gray-700 text-sm">{leader.title}</p>
              <p className="text-gray-600 text-sm">{leader.desc}</p>
            </div>
          ))}

          {/* Bottom Row (2 Members Centered) */}
          <div className="col-span-3 flex justify-center gap-24 mt-10 gap-x-60">
            {leaders.slice(3).map((leader, index) => (
              <div key={index} className="flex flex-col items-center">
                <img
                  src={leader.img}
                  alt={leader.name}
                  className="w-28 h-28 rounded-full object-cover mb-4 shadow-md "
                />
                <h3 className="font-semibold text-gray-900 uppercase">
                  {leader.name}
                </h3>
                <p className="text-gray-700 text-sm">{leader.title}</p>
                <p className="text-gray-600 text-sm">{leader.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>



    
    </>
  );
};

export default OurLeadership;