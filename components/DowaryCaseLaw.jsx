import React from 'react';
import ContactUsPage from './ContactUsPage';

const DowaryCaseLaw = () => {
  return (
    <>
    <section
      className="relative w-full h-64 sm:h-80 md:h-96 bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage: "url('https://i0.wp.com/thebasicstructureconlaw.wordpress.com/wp-content/uploads/2020/10/1573657162supreme-court-of-india.jpeg?resize=1400%2C831&ssl=1')",
      }}
    >
      <div className="absolute inset-0  opacity-50"></div>
      <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white relative z-10 text-center px-4">
        Our Service
      </h2>
    </section>

  <section className="px-6 md:px-20 py-12 bg-white text-black">
      {/* Main Heading */}
      <h1 className="text-3xl md:text-4xl font-bold mb-4">
        Dowry Case Lawyers In Delhi
      </h1>
      <p className="text-lg leading-relaxed mb-6">
        Dowry is a social evil in the society, that has caused unimaginable tortures and
        crimes towards women. In India, the payment of a dowry was prohibited in 1961 under
        Indian civil law and subsequently by Sections 304B and 498a of the Indian Penal Code
        were enacted to make it easier for the wife to seek redress from potential harassment
        by the husband's family. Dowry laws have come under criticism as they have been
        misused by women and their families.
      </p>
      <p className="text-lg leading-relaxed mb-6">
        <span className="font-bold">Sandhya Gupta & Associates</span> has Expert Lawyers For
        Dowry Case in Delhi Who Can Fight for Your Right. In India. Someone accused of taking
        dowry is therefore subject to a multiplicity of legal processes.
      </p>

      {/* DOWRY ACT */}
      <h2 className="text-2xl font-bold mt-10 mb-3">DOWRY ACT</h2>
      <p className="text-lg leading-relaxed mb-6">
        In Dowry Act, “dowry” means any property or valuable security given or agreed to be
        given either directly or indirectly— (a) by one party to a marriage to the other
        party to the marriage ; or (b) by the parents of either party to a marriage or by
        any other person, to either party to the marriage or to any other person, at or
        before [or any time after the marriage] in connection with the marriage of the said
        parties, but does not include] dower or mahr in the case of persons to whom the
        Muslim Personal Law (Shariat) applies. Explanation I.— 3[***] Explanation II.—The
        expression “valuable security” has the same meaning as in Section 30 of the Indian
        Penal Code (45 of 1860).
      </p>

      {/* IPC SECTION 406 */}
      <h2 className="text-2xl font-bold mt-10 mb-3">IPC SECTION 406</h2>
      <p className="text-lg leading-relaxed mb-6">
        This section, for offences related to Criminal Breach of Trust, is usually applied
        in investigation of straphang recovery from the husband and his family. Offences
        under this section are bail able and cognizable. Section 406.
      </p>

      {/* PUNISHMENT */}
      <h2 className="text-2xl font-bold mt-10 mb-3">
        PUNISHMENT FOR CRIMINAL BREACH OF TRUST
      </h2>
      <p className="text-lg leading-relaxed mb-6">
        Whoever commits criminal breach of trust shall be punished with imprisonment of
        either description for a term which may extend to three years, or with fine, or with
        both.
      </p>

      {/* IPC SECTION 304B */}
      <h2 className="text-2xl font-bold mt-10 mb-3">IPC SECTION 304B</h2>
      <p className="text-lg leading-relaxed mb-6">
        This Section of the Indian Penal Code was inserted by a 1986 amendment. The wording
        of the law states: Section 304B. Dowry death Where the death of a woman is caused by
        any burns or bodily injury or occurs otherwise than under normal circumstances
        within seven years of her marriage and it is shown that soon before her death she
        was subjected to cruelty or harassment by her husband or any relative of her husband
        for, or in connection with, any demand for dowry, such death shall be called "dowry
        death" and such husband or relative shall be deemed to have caused her death.
      </p>
    </section>

       {/* Map Section */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-[#124076] mb-4">Find Us on Map</h2>
            <p className="text-gray-600">Visit our office for a consultation</p>
          </div>
          <div className="w-full h-96 rounded-lg overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3306.2233913121413!2d-118.072!3d34.08!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2c75ddc27da13%3A0xe22fdf6f254608f4!2sRosemead%2C%20CA%2091770%2C%20USA!5e0!3m2!1sen!2s!4v1629794729807!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Office Location"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Contact Content Section */}
      <section className="py-16 px-6 mt-10 ml-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form - Left Side */}
            <div className="space-y-6">
              <h2 className="text-1xl font-bold text-[#124076] mb-1">Get in Touch</h2>
              
              <form className="space-y-6">
                <div>
                  <textarea
                    rows="6"
                    placeholder="Enter Message"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF9B00] focus:border-[#FF9B00] focus:outline-none transition-all resize-none"
                  ></textarea>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <input
                      type="text"
                      placeholder="Enter your name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF9B00] focus:border-[#FF9B00] focus:outline-none transition-all"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="Email"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF9B00] focus:border-[#FF9B00] focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <input
                    type="text"
                    placeholder="Enter Subject"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF9B00] focus:border-[#FF9B00] focus:outline-none transition-all"
                  />
                </div>

                <button
                  type="submit"
                  className="px-8 py-3 border-2 border-[#FF9B00] text-[#FF9B00] font-semibold rounded-lg hover:bg-[#FF9B00] hover:text-white transition-all duration-300"
                >
                  SEND
                </button>
              </form>
            </div>

            {/* Contact Information - Right Side */}
            <div className="space-y-8 ">
              <div className="flex items-start space-x-4 mt-5">
                <div className="bg-[#FF9B00] text-white p-3 rounded-lg">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-[#124076] text-lg ">Buttonwood, California.</h3>
                  <p className="text-gray-600">Rosemead, CA 91770</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-[#FF9B00] text-white p-3 rounded-lg">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-[#124076] text-lg">+1 253 565 2365</h3>
                  <p className="text-gray-600">Mon to Fri 9am to 6pm</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-[#FF9B00] text-white p-3 rounded-lg">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-[#124076] text-lg">support@colorlib.com</h3>
                  <p className="text-gray-600">Send us your query anytime!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
</>
  );
};

export default DowaryCaseLaw;