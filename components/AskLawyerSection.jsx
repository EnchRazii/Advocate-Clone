import React, { useState, useEffect } from 'react';
import StyledCard from './StyledCard';

const categories = [
  { label: "Any other Legal Issue", icon: "https://www.legalkart.com/frontend/client_base_web/layout-optim/ask-lawyer/card-anim-avatar.png", desc: "I want to know that My grandfather is expired few months back and after that my father mother and grandmother is supporting to small brother all payments to my ancestral property." },
  { label: "Property", icon: "https://www.legalkart.com/frontend/client_base_web/layout-optim/ask-lawyer/card-anim-avatar.png", desc: "I want to know that My grandfather is expired few months back and after that my father mother a shop and giving all payments to my child I m married with 2 kids Parents are not giving to us from ancestral property." },
  { label: "Recovery", icon: "https://www.legalkart.com/frontend/client_base_web/layout-optim/ask-lawyer/card-anim-avatar.png", desc: "I want to know about the process of recovery for my outstanding dues." },
  { label: "Court marriage and registration", icon: "https://www.legalkart.com/frontend/client_base_web/layout-optim/ask-lawyer/card-anim-avatar.png", desc: "I want to know that My grandfather is expired few months back and after that my father mother and grandmother is having property." },
  { label: "Civil", icon: "https://www.legalkart.com/frontend/client_base_web/layout-optim/ask-lawyer/card-anim-avatar.png", desc: "I want they are selling a shop and giving all payments to my small brother favour He is married and not having any child I m married with 2 kids Parents" },
  { label: "Property", icon: "https://www.legalkart.com/frontend/client_base_web/layout-optim/ask-lawyer/card-anim-avatar.png", desc: "I want to know that My grandfather is expired few months back and after that my father mother and grandmother is supporting to small brother even they are selling a shop and giving all payments to my small brother favour He is married and not having any child I m married with 2 kids Parents are not giving to us from ancestral property." },
  { label: "Banking/Finance", icon: "https://www.legalkart.com/frontend/client_base_web/layout-optim/ask-lawyer/card-anim-avatar.png", desc: "I want to know about the banking and finance laws related to my business." },
  { label: "Court marriage and registration", icon: "https://www.legalkart.com/frontend/client_base_web/layout-optim/ask-lawyer/card-anim-avatar.png", desc: "I want to know that My grandfather is expired few months back and after that my father mother and grandmother is supporting to small brother even they are selling a shop and giving all payments to my small brother favour He is married and not having any child I m married with 2 kids Parents are not giving to us from ancestral property." },
  { label: "Any other Legal Issue", icon: "https://www.legalkart.com/frontend/client_base_web/layout-optim/ask-lawyer/card-anim-avatar.png", desc: "I want to know that My grandfather is expired few months back and after that my father mother and grandmother is supporting to small property." },
  { label: "Landlord/Tenant", icon: "https://www.legalkart.com/frontend/client_base_web/layout-optim/ask-lawyer/card-anim-avatar.png", desc: "I want to know that My grandfather is expired few months back and after that my father mother and grandmother is supporting to small brother even they are selling a shop and giving all payments to my small brother favour He is married and not having any child I m married with 2 kids Parents are not giving to us from ancestral property." },
  { label: "Family Dispute", icon: "https://www.legalkart.com/frontend/client_base_web/layout-optim/ask-lawyer/card-anim-avatar.png", desc: "I want to know that My grandfather is expired few months back and after that my father mother and grandmother is supporting to small property." },
  { label: "Court marriage and registration", icon: "https://www.legalkart.com/frontend/client_base_web/layout-optim/ask-lawyer/card-anim-avatar.png", desc: "I want to know that My grandfather is expired few months back and after that my father mother and grandmother is supporting to small brother even they are selling a shop and giving all payments to my small brother favour He is married and not having any child I m married with 2 kids Parents are not giving to us from ancestral property." },
];

const enquiries = [
  {
    city: "New Delhi",
    text: "Required lawyer in Srinagar (J & K) for execution of transfer decree for recovery of sums from judgement debtor for decree passed by Court in Delhi",
  },
  {
    city: "Ludhiana",
    text: "I want to know that My grandfather is expired few months back and after that my father mother and grandmother is supporting to small brother even they are selling a shop and giving all payments to my small brother favour He is married and not having any child I m married with 2 kids Parents are not giving to us from ancestral property",
  },
  {
    city: "Gurgaon",
    text: "I need to draft legal authorization letter to bank",
  },
  {
    city: "Mumbai",
    text: "Mere mom dad nhi hain Main aur mere siblings dada ke saath rahte hain. Dada ab apni self acquired property bech rahe hain Aur hame vo apne saath nhi rakhenge So koi law hai jis se hum dada ko property bechne se rok sake Plzz help related my Queries",
  },
  {
    city: "Jamshedpur",
    text: "Girl is hindu and boy is muslim",
  },
  {
    city: "Mumbai",
    text: "Two brothers were tenant of a landlord in a commercial property.One brother had one son and a daughter (both minor) when he got divorced with his wife.The children's went into mother's custody at the time of divorce and after some years the husband (co tenant) also died. Now can the children of the deceased brother(co tenant) claim the right",
  },
  {
    city: "Armoor",
    text: "hi dear sir @ madam i am work enterprises shop casher my owner my big bother my owner all cosmer money take and leave in city all cosmer tarcher and attack me and my family what i do sir",
  },
  {
    city: "Nagina",
    text: "If mother willed her property,then a daughter can claim her share or not",
  },
  {
    city: "Guntur",
    text: "Grand father died how many years for grandson property right",
  },
  {
    city: "Saharsa",
    text: "We are facing many problems on my family so please call me",
  },
];

const faqs = [
    {
      question: "If I am married in a foreign country, and my husband ill-treats me for Dowry, can I still file a case against him under the Dowry Prohibition Act?",
      answer: "Dowry demand is not just restricted to India. There have been cases where wives have been harassed for Dowry in a foreign country. In such a situation:\n1. You cannot file a case under the Dowry Prohibition Act 1961. As the application of this Act is limited to all those marriages which take place within India, except J&K.\n2. You should consider invoking the relevant law of the country where you are residing as of now.",
    },
    {
      question: "How long can a Dowry case go on for? What would be the costs involved?",
      answer: "The duration of a Dowry case can vary depending on several factors such as court backlog, evidence presentation, and legal proceedings. Costs typically range from INR 10,000 to INR 1,00,000 depending on the complexity.",
    },
    {
      question: "How is Dowry different from the gifts one receives during the marriage?",
      answer: "Dowry is a mandatory payment demanded by the groom's family, whereas gifts are voluntary and given out of goodwill during the marriage ceremony.",
    },
    {
      question: "If I am married in a foreign country, and my husband ill-treats me for Dowry, can I still file a case against him under the Dowry Prohibition Act?",
      answer: "Dowry demand is not just restricted to India. There have been cases where wives have been harassed for Dowry in a foreign country. In such a situation:\n1. You cannot file a case under the Dowry Prohibition Act 1961. As the application of this Act is limited to all those marriages which take place within India, except J&K.\n2. You should consider invoking the relevant law of the country where you are residing as of now.",
    },
    {
      question: "How long can a Dowry case go on for? What would be the costs involved?",
      answer: "The duration of a Dowry case can vary depending on several factors such as court backlog, evidence presentation, and legal proceedings. Costs typically range from INR 10,000 to INR 1,00,000 depending on the complexity.",
    },
    {
      question: "How is Dowry different from the gifts one receives during the marriage?",
      answer: "Dowry is a mandatory payment demanded by the groom's family, whereas gifts are voluntary and given out of goodwill during the marriage ceremony.",
    },
  ];

const AskLawyerSection = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % categories.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

const [openIndex, setOpenIndex] = useState(null);


  return (
    <>
      <section
        className="py-10 flex items-center justify-between w-full h-120"
        style={{
          backgroundImage: "url('https://www.legalkart.com/frontend/client_base_web/layout-optim/ask-lawyer/ask-lawyer-banner.webp')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="ml-50 bg-white bg-opacity-80 p-4 rounded-md mb-30">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            Ask a Lawyer
          </h2>
          <p className="text-base md:text-lg text-gray-600 mb-4 ">
            Ask now and get answer within 2 hours from <br />
            expert Lawyers.
          </p>
          <button className="bg-[#FF9B00] text-white px-6 py-2 rounded-md hover:bg-blue-700">
            Ask A Lawyer
          </button>
        </div>
        <div className="flex items-center mr-80 mb-25" style={{ minHeight: 120 }}>
          <div className="w-96 overflow-hidden" style={{ height: 240 }}>
            <div
              className="transition-transform duration-700 ease-in-out"
              style={{ transform: `translateY(-${current * 80}px)` }}
            >
              {categories.map((cat, idx) => (
                <div
                  key={cat.label + idx}
                  className="flex items-start p-4 rounded-lg shadow-md bg-white border-l-4 border-[#FF9B00] mb-2"
                  style={{ minHeight: 80 }}
                >
                  <img src={cat.icon} alt="icon" className="w-10 h-10 rounded-full mr-3" />
                  <div>
                    <div className="font-semibold text-gray-700 mb-1">{cat.label}</div>
                    {idx >= current && idx < current + 3 && cat.desc && (
                      <div className="text-gray-600 text-sm leading-tight">{cat.desc}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

{/* Recent Enquiries */}
      <section className="py-12 bg-white">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
          Recent Enquiries
        </h2>
        <div className="max-w-7xl mx-auto grid grid-cols-4 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
          {enquiries.map((enquiry, index) => (
            <StyledCard key={index} city={enquiry.city} text={enquiry.text} />
          ))}
        </div>
      </section>

{/* Frequently Asked Questions */}
      <section className="bg-gray-50 text-black py-10 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-center relative z-10">
          {/* Left: FAQ Data */}
          <div className="md:w-2/3 w-full flex flex-col items-center justify-center md:items-start md:justify-center">
            <h2 className="text-3xl font-bold mb-4 text-center md:text-left">Frequently Asked Questions</h2>
            <p className="text-sm mb-6 text-center md:text-left text-[#FF9B00]" >Below you will find answers to the questions asked by most of the enquirers.</p>
            <div className="space-y-4 w-full">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white text-black p-4 rounded-lg shadow-md cursor-pointer"
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{faq.question}</span>
                    <span className="w-5 h-5 bg-[#FF9B00] rounded-full flex items-center justify-center text-white text-xs">
                      {openIndex === index ? '✔' : '▼'}
                    </span>
                  </div>
                  {openIndex === index && (
                    <p className="text-sm text-gray-600 mt-2">{faq.answer}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Right: BG Image absolutely positioned */}
        <div className="hidden md:block absolute top-1/2 right-0 transform -translate-y-1/2 h-full w-1/2 flex items-center justify-center z-0">
          <div className="relative w-full h-full flex items-center justify-center">
            <img
              src="https://www.legalkart.com/frontend/client_base_web/layout-optim/ask-lawyer/faq-image.webp"
              alt="FAQ Illustration"
              className="w-3/4 h-auto object-contain mx-auto"
              style={{ maxHeight: '400px' }}
            />
            <div className="absolute -top-4 -left-10 w-24 h-24 bg-yellow-400 rounded-full opacity-80"></div>
            <div className="absolute -bottom-6 -right-10 w-16 h-16 bg-yellow-300 rounded-full opacity-80"></div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AskLawyerSection;

