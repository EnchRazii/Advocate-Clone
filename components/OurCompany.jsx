import React, { useRef, useEffect, useState } from 'react';

const OurCompany = () => {
  const aboutUsRef = useRef(null);
  const whoWeAreRef = useRef(null);
  const transformWorkRef = useRef(null);
  const justWorldRef = useRef(null);
  const relxDivisionRef = useRef(null);
  const fastFactsRef = useRef(null);
  const discoverMoreRef = useRef(null);
  const whoWeAreLeftImageRef = useRef(null);
  const whoWeAreRightContentRef = useRef(null);
  const transformLeftContentRef = useRef(null);
  const transformRightImageRef = useRef(null);
  const justWorldLeftImageRef = useRef(null);
  const justWorldRightContentRef = useRef(null);
  const relxLeftContentRef = useRef(null);
  const relxRightImageRef = useRef(null);
  const [aboutUsVisible, setAboutUsVisible] = useState(false);
  const [whoWeAreVisible, setWhoWeAreVisible] = useState(false);
  const [transformWorkVisible, setTransformWorkVisible] = useState(false);
  const [justWorldVisible, setJustWorldVisible] = useState(false);
  const [relxDivisionVisible, setRelxDivisionVisible] = useState(false);
  const [fastFactsVisible, setFastFactsVisible] = useState(false);
  const [discoverMoreVisible, setDiscoverMoreVisible] = useState(false);
  const [whoWeAreLeftImageVisible, setWhoWeAreLeftImageVisible] = useState(false);
  const [whoWeAreRightContentVisible, setWhoWeAreRightContentVisible] = useState(false);
  const [transformLeftContentVisible, setTransformLeftContentVisible] = useState(false);
  const [transformRightImageVisible, setTransformRightImageVisible] = useState(false);
  const [justWorldLeftImageVisible, setJustWorldLeftImageVisible] = useState(false);
  const [justWorldRightContentVisible, setJustWorldRightContentVisible] = useState(false);
  const [relxLeftContentVisible, setRelxLeftContentVisible] = useState(false);
  const [relxRightImageVisible, setRelxRightImageVisible] = useState(false);

  useEffect(() => {
    const observer = new window.IntersectionObserver(
      ([entry]) => {
        setAboutUsVisible(entry.isIntersecting);
      },
      { threshold: 0.3 }
    );
    if (aboutUsRef.current) observer.observe(aboutUsRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observer = new window.IntersectionObserver(
      ([entry]) => {
        setWhoWeAreVisible(entry.isIntersecting);
        setWhoWeAreLeftImageVisible(entry.isIntersecting);
        setWhoWeAreRightContentVisible(entry.isIntersecting);
      },
      { threshold: 0.3 }
    );
    if (whoWeAreRef.current) observer.observe(whoWeAreRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observer = new window.IntersectionObserver(
      ([entry]) => {
        setTransformWorkVisible(entry.isIntersecting);
        setTransformLeftContentVisible(entry.isIntersecting);
        setTransformRightImageVisible(entry.isIntersecting);
      },
      { threshold: 0.3 }
    );
    if (transformWorkRef.current) observer.observe(transformWorkRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observer = new window.IntersectionObserver(
      ([entry]) => {
        setJustWorldVisible(entry.isIntersecting);
        setJustWorldLeftImageVisible(entry.isIntersecting);
        setJustWorldRightContentVisible(entry.isIntersecting);
      },
      { threshold: 0.3 }
    );
    if (justWorldRef.current) observer.observe(justWorldRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observer = new window.IntersectionObserver(
      ([entry]) => {
        setRelxDivisionVisible(entry.isIntersecting);
        setRelxLeftContentVisible(entry.isIntersecting);
        setRelxRightImageVisible(entry.isIntersecting);
      },
      { threshold: 0.3 }
    );
    if (relxDivisionRef.current) observer.observe(relxDivisionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observer = new window.IntersectionObserver(
      ([entry]) => {
        setFastFactsVisible(entry.isIntersecting);
      },
      { threshold: 0.3 }
    );
    if (fastFactsRef.current) observer.observe(fastFactsRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observer = new window.IntersectionObserver(
      ([entry]) => {
        setDiscoverMoreVisible(entry.isIntersecting);
      },
      { threshold: 0.3 }
    );
    if (discoverMoreRef.current) observer.observe(discoverMoreRef.current);
    return () => observer.disconnect();
  }, []);

  const facts = [
    {
      number: "1.5K",
      highlight: "K",
      title: "Technologists",
      desc: "We have more than 1500 technologists with advanced technology skills working in our local innovation centers around the world.",
    },
    {
      number: "2.5PB",
      highlight: "PB",
      title: "Global Content",
      desc: "Our global content collection contains roughly 2.5 petabytes of data, 150x the size of Wikipedia.",
    },
    {
      number: "139B",
      highlight: "B",
      title: "Documents and Records",
      desc: "Our global legal and news database contains 139 billion documents and records with 1.9 million new legal documents being added daily.",
    },
    {
      number: "39K",
      highlight: "K",
      title: "Premium Resources",
      desc: "Nexis news and business content include over 39,000 premium sources in 37 languages, covering more than 180 countries. It has data including 400 million company profiles and a content archive dating back 40 years.",
    },
    {
      number: "273M",
      highlight: "M",
      title: "Dockets & Documents",
      desc: "Our collection includes 273 million dockets and documents from courts, regulatory bodies, and government sources.",
    },
    {
      number: "135M",
      highlight: "M",
      title: "Patent Documents",
      desc: "Our database provides access to 135 million patent documents, helping businesses with innovation and protection.",
    },
  ];

  const items = [
    {
      img: "https://cdn-icons-png.flaticon.com/512/2910/2910768.png",
      title: "OUR MISSION",
      desc: "Be part of our community and learn how we are shaping a more just world",
    },
    {
      img: "https://cdn-icons-png.flaticon.com/512/3176/3176363.png",
      title: "CULTURE & RESPONSIBILITY",
      desc: "Who we are and how we serve our communities with inclusivity and diversity",
    },
    {
      img: "https://cdn-icons-png.flaticon.com/512/2965/2965879.png",
      title: "NEWS & UPDATES",
      desc: "Be part of our community and learn how we are shaping a more just world",
    },
    {
      img: "https://cdn-icons-png.flaticon.com/512/747/747376.png",
      title: "LEADERSHIP",
      desc: "Meet the leadership team",
    },
  ];

  return (
    <>
      <section
        className="relative w-full h-64 sm:h-80 md:h-96 bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: "url('https://i0.wp.com/thebasicstructureconlaw.wordpress.com/wp-content/uploads/2020/10/1573657162supreme-court-of-india.jpeg?resize=1400%2C831&ssl=1')",
        }}
      >
        <div className="absolute inset-0 opacity-50"></div>
        <h2
          ref={aboutUsRef}
          className={`text-4xl sm:text-5xl md:text-6xl font-bold text-white relative z-10 text-center px-4 ${aboutUsVisible ? 'animate-slide-down' : ''}`}
        >
          About Us
        </h2>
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

      <section ref={whoWeAreRef} className="w-full py-12 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2
            className={`text-3xl font-semibold text-center mb-12 text-gray-800 ${whoWeAreVisible ? 'animate-slide-down' : ''}`}
          >
            Who We Are
          </h2>
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div ref={whoWeAreLeftImageRef} className={`relative group ${whoWeAreLeftImageVisible ? 'animate-slide-left' : ''}`}>
              <img
                src="https://www.lexisnexis.in/images/global-information-and-analytics-company.jpg"
                alt="Analytics"
                className="w-full rounded-md shadow-md"
              />
              <div
                className="absolute inset-0 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: 'linear-gradient(135deg, rgba(18, 64, 118, 0.9), rgba(255, 155, 0, 0.4))',
                  zIndex: 1,
                }}
              ></div>
            </div>
            <div ref={whoWeAreRightContentRef} className={`relative group ${whoWeAreRightContentVisible ? 'animate-slide-right' : ''}`}>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                Global Information & Analytics Company
              </h3>
              <p className="text-gray-700 leading-relaxed">
                We are India’s largest online network for legal products and help
                professionals and businesses make better, informed decisions. We
                own more than <strong>65 billion documents</strong> that record
                from more than 45,000 legal, news and business sources. Our
                comprehensive legal information (books, documents, and resources)
                size is close to <strong>3 petabytes</strong> which is almost 150
                times the size of Wikipedia and becomes double almost every third
                year.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section ref={transformWorkRef} className="w-full py-12 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div ref={transformLeftContentRef} className={`relative group ${transformLeftContentVisible ? 'animate-slide-left' : ''}`}>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Transforming the Way Our Customers Work
            </h3>
            <p className="text-gray-700 leading-relaxed">
              We focus on delivering state-of-the-art resources combined with the
              latest tools and technology for better decision-making and developing
              effective strategies–beneficial for individuals or law firms. Along
              with access to our global legal database, we also give our customers
              the power of using the latest technology–machine learning, natural
              language processing, visualization, and artificial intelligence.
            </p>
          </div>
          <div ref={transformRightImageRef} className={`relative group ${transformRightImageVisible ? 'animate-slide-right' : ''}`}>
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=870&q=80"
              alt="Customers Working"
              className="w-full rounded-md shadow-md"
            />
            <div
              className="absolute inset-0 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: 'linear-gradient(135deg, rgba(18, 64, 118, 0.9), rgba(255, 155, 0, 0.4))',
                zIndex: 1,
              }}
            ></div>
          </div>
        </div>
      </section>

      <section ref={justWorldRef} className="w-full py-12 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div ref={justWorldLeftImageRef} className={`relative group ${justWorldLeftImageVisible ? 'animate-slide-left' : ''}`}>
            <img
              src="https://www.lexisnexis.in/images/shaping-a-more-just-world.jpg"
              alt="Shaping a More Just World"
              className="w-full rounded-md shadow-md"
            />
            <div
              className="absolute inset-0 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: 'linear-gradient(135deg, rgba(18, 64, 118, 0.9), rgba(255, 155, 0, 0.4))',
                zIndex: 1,
              }}
            ></div>
          </div>
          <div ref={justWorldRightContentRef} className={`relative group ${justWorldRightContentVisible ? 'animate-slide-right' : ''}`}>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Shaping a More Just World
            </h3>
            <p className="text-gray-700 leading-relaxed">
              We are committed to the mission of advancing the rule of law around the world. Combining our amazing content (all the latest legal research, documents, online legal books, etc.), technology, and expertise, we value the opportunity that we’ve got to shape a more just world for ourselves, our customers, our communities, and the people around us. We understand the responsibility of giving back to society and hence our motto of building peace and prosperity in society remains at the center of what we do.
            </p>
          </div>
        </div>
      </section>

      <section ref={relxDivisionRef} className="w-full py-12 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div ref={relxLeftContentRef} className={`relative group ${relxLeftContentVisible ? 'animate-slide-left' : ''}`}>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              A Division of RELX
            </h3>
            <p className="text-gray-700 leading-relaxed">
              We are a division of RELX Group, along with Elsevier, LexisNexis Risk Solutions, and Reed Exhibitions. Globally, we have more than 10000 employees working across 170+ countries, making us the largest player in the industry. Also, our network together contains more than 65 billion documents that record from more than 45000 legal, news and business sources. This makes us one of the most convenient options for lawyers and law firms to find all updated titles, bare acts, or the latest books on property law, law guidebooks, or any other subject.
            </p>
          </div>
          <div ref={relxRightImageRef} className={`relative group ${relxRightImageVisible ? 'animate-slide-right' : ''}`}>
            <img
              src="https://www.lexisnexis.in/images/a-division-of-relx.jpg"
              alt="A Division of RELX"
              className="w-full rounded-md shadow-md"
            />
            <div
              className="absolute inset-0 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: 'linear-gradient(135deg, rgba(18, 64, 118, 0.9), rgba(255, 155, 0, 0.4))',
                zIndex: 1,
              }}
            ></div>
          </div>
        </div>
      </section>

      <section ref={fastFactsRef} className="w-full py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2
            className={`text-4xl font-semibold text-gray-900 mt-12 mb-14 mr-20 ${fastFactsVisible ? 'animate-slide-down' : ''}`}
          >
            LexisNexis Legal & Professional Fast Facts
          </h2>
          <div className="grid md:grid-cols-2 gap-12 text-left">
            {facts.map((fact, index) => (
              <div key={index} className={`relative group ${fastFactsVisible ? 'animate-slide-up' : ''}`}>
                <h3 className="text-4xl font-bold text-gray-900 mb-2">
                  {fact.number.replace(fact.highlight, "")}
                  <span className="text-[#FF9B00]">{fact.highlight}</span>
                </h3>
                <h4 className="text-lg font-medium text-gray-800 mb-2">
                  {fact.title}
                </h4>
                <p className="text-gray-600 leading-relaxed">{fact.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section ref={discoverMoreRef} className="w-full py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2
            className={`text-3xl font-semibold text-gray-900 mb-12 ${discoverMoreVisible ? 'animate-slide-down' : ''}`}
          >
            Discover More About LexisNexis
          </h2>
          <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-10 mb-15">
            {items.map((item, index) => (
              <div key={index} className={`flex flex-col items-center text-center ${discoverMoreVisible ? 'animate-slide-up' : ''}`}>
                <img src={item.img} alt={item.title} className="w-16 h-16 mb-5" />
                <h3 className="font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default OurCompany;