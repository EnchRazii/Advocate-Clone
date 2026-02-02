import React from 'react';

const CultureResponsibilitySection = () => {
  return (
    <>
    <section
      className="w-full py-12 relative overflow-hidden h-71"
      style={{
        backgroundImage:
          "url('https://www.lexisnexis.in/images/culture_and_responsibility.jpg')",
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

 <section className="max-w-7xl mx-auto px-6 py-16">
      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-semibold text-center mb-12">
        Committed to Inclusion & Diversity
      </h2>

      {/* Content */}
      <div className="grid grid-cols-2 md:grid-cols-2 gap-8 items-center">
        {/* Left Image */}
        <div>
          <img
            src="https://www.lexisnexis.in/images/committed-to-inclusion-and-diversity.jpg" // apna image path yaha daalo
            alt="Inclusion & Diversity"
            className="rounded-lg shadow-md"
          />
        </div>

        {/* Right Text */}
        <div>
          <p className="text-gray-700 text-lg leading-relaxed mb-35">
            At LexisNexis Legal & Professional, our company is extremely
            committed to inclusion and diversity (I&amp;D). We serve the
            communities that further serve the people of the country. Thus,
            we take strict measures to ensure that the highest quality
            standards are maintained in everything we do. Our cutting-edge
            technology and al, our company is extremely
            committed to inclusion and diversity (I&amp;D). We serve the
            communities that further serve the people of the country. Thus,
            we take strict machine learning, new
            language processing, and AI that make our resources and insights
            a powerful tool for any individual or entity.
          </p>
        </div>
      </div>
    </section>
      

       <section className="max-w-7xl mx-auto px-6 py-16">
      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-semibold text-center mb-16">
        Our Core Values
      </h2>

      {/* Grid Items */}
      <div className="grid grid-cols- 2 md:grid-cols-2 gap-12">
        {/* Customer Focus */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Customer focus</h3>
          <p className="text-gray-700 leading-relaxed">
            Everything we do is driven by our customers' needs. We want to be
            their indispensable partner. With a passion for understanding and
            exceeding our customers' expectations, we strive to provide
            demonstrably superior products and services with the highest level
            of quality and excellence. We are professional in all our customer
            dealings. We are highly valued and respected by our customers.
          </p>
        </div>

        {/* Innovation */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Innovation</h3>
          <p className="text-gray-700 leading-relaxed">
            With an entrepreneurial mindset and attitude, we try to foster a
            culture where we welcome and push change; we challenge the status
            quo. We encourage our people to innovate—take some risks and learn
            from mistakes. We support our people and are ready to make bold
            moves and decisions. Encouraging out-of-the-box thinking, we try to
            keep things simple and minimize bureaucracy. Learn more about our
            approach to innovation in the Innovation Station.
          </p>
        </div>

        {/* Valuing Our People */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Valuing our people</h3>
          <p className="text-gray-700 leading-relaxed">
            We understand that our people are our assets and hence we put them
            on the highest priority. We focus on recruiting, developing, and
            retaining outstanding people. Our managers are directly responsible
            for the development of their people. We recognize and reward
            achievement. We enjoy what we do and we celebrate success. We
            empower our people to maximize their potential and contribution. We
            respect our people and believe in open and honest communication. We
            behave in an ethical and principled manner.
          </p>
        </div>

        {/* Boundarylessness */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Boundarylessness</h3>
          <p className="text-gray-700 leading-relaxed">
            We welcome the global nature of our business and encourage people
            to work collaboratively across business units, hierarchies, and
            functions. We constantly strive to break down barriers between
            organizations. Our people are supportive of each other. We seek
            partnerships with customers and suppliers.
          </p>
        </div>
      </div>
    </section>


 <section className="max-w-7xl mx-auto px-6 py-16">
      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-semibold text-center mb-12">
        Committed to Inclusion & Diversity
      </h2>

      {/* Content */}
      <div className="grid grid-cols-2 md:grid-cols-2 gap-1 items-center ">
        {/* Left Image */}
        <div>
          <img
            src="https://www.lexisnexis.in/images/caring-for-our-communities.jpg" // apna image path yaha daalo
            alt="Inclusion & Diversity"
            className="rounded-lg shadow-md h-90 ml-10"
          />
        </div>

        {/* Right Text */}
        <div>
          <p className="text-gray-700 text-lg leading-relaxed mb-29">
            At LexisNexis Legal & Professional, our company is extremely
            committed to inclusion and diversity (I&amp;D). We serve the
            communities that further serve the people of the country. Thus,
            we take strict measures to ensure that the highest quality
            standards are maintained in everything we do. Our cutting-edge
            technology and al, our company is extremely
            committed to inclusion and diversity (I&amp;D). We serve the
            communities that further serve the people of the country. Thus,
            we take strict machine learning, new
            language processing, and AI that make our resources and insights
            a powerful tool for any individual or entity.
          </p>
        </div>
      </div>
    </section>

    </>
  );
};

export default CultureResponsibilitySection;