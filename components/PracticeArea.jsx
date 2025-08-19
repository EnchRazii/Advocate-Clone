import React from 'react';

const practiceAreas = [
  {
    title: 'Vehicle Accident',
    description: 'Lorem ipsum dolor sit amet, ectetur adipiscing elit, sed do eiusmod tem incididunt ut labore et dolore.',
    imageUrl: 'https://images.pexels.com/photos/29548896/pexels-photo-29548896.jpeg',
    icon: <i className="flaticon-care text-3xl text-gray-700"></i>,
  },
  {
    title: 'Health Law',
    description: 'Lorem ipsum dolor sit amet, ectetur adipiscing elit, sed do eiusmod tem incididunt ut labore et dolore.',
    imageUrl: 'https://themewagon.github.io/justlaw/assets/img/legal/legal_2.png',
    icon: <i className="flaticon-care text-3xl text-gray-700"></i>,
  },
  {
    title: 'Insurance Law',
    description: 'Lorem ipsum dolor sit amet, ectetur adipiscing elit, sed do eiusmod tem incididunt ut labore et dolore.',
    imageUrl: 'https://themewagon.github.io/justlaw/assets/img/legal/legal_3.png',
    icon: <i className="flaticon-care text-3xl text-gray-700"></i>,
  },
];

const PracticeCard = ({ title, description, imageUrl, icon }) => (
  <div className="bg-white shadow-lg rounded-lg overflow-hidden group">
    <div className="relative">
      <img className="w-full h-64 object-cover" src={imageUrl} alt={title} />
      <div className="absolute bottom-0 right-0 mb-4 mr-4 bg-white p-3 rounded-md shadow-md group-hover:bg-[#FF9B00] group-active:bg-red-700 transition-all duration-500 flex items-center justify-center transform group-hover:translate-y-4">
        <i className="flaticon-care text-3xl text-gray-700 group-hover:text-white group-active:text-white transition-all duration-500 cursor-pointer"></i>
      </div>
    </div>
    <div className="p-8">
      <h3 className="text-2xl font-serif text-gray-800 mb-4 group-hover:text-[#FF9B00] transition-colors duration-300">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  </div>
);

const PracticeArea = () => {
  return (
    <section className="bg-gray-50 py-20 flex justify-center ">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif text-gray-800">Legal Practice Area.</h2>
         <div className="w-24 h-1 bg-[#FF9B00] mx-auto mt-4 relative overflow-hidden">
  <span className="absolute top-0 left-0 h-full w-1/10 bg-white animate-slide"></span>
</div>

        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
          {practiceAreas.map((area, index) => (
            <PracticeCard key={index} {...area} />
          ))}
        </div>
      </div>
      <button className="fixed bottom-8 right-8 bg-[#FF9B00] text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg hover:bg-[#FF9B00] transition-colors duration-300">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
        </svg>
      </button>
    </section>
  );
};

export default PracticeArea;
