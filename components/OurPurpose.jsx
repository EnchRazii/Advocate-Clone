import React from 'react';

const OurPurpose = () => {

 
  
  return (
    <>
  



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
      {/* </div> */}
    </section>
      
    </>
  );
};

export default OurPurpose;