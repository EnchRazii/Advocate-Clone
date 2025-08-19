import React from "react";
import { Search } from "lucide-react";

const topics = [
  "Online Police Clearance Certificate",
  "Character Certificate Download",
  "Character Certificate Online",
  "Police Character Certificate",
  "Bns Section 137 In Hindi",
  "Police Clearance Certificate Download",
  "Supreme Court Stray Dog Order",
  "Animal Bite Incidents Delhi Ncr",
  "Stray Dog Shelters Delhi Ncr",
  "Police Clearance Certificate Visa",
  "Strategy Games",
  "Stray Dog Menace In India",
  "Section 137",
  "Delhi–Ncr Stray Dogs",
  "Supreme Court Dog Relocation Order",
  "Sc Order On Stray Dogs 2025",
  "Police Clearance Certificate For Job",
  "Ancestral Property Sale Tax",
  "Inheritance Tax Rules",
  "Tax On Ancestral Property",
];

const blogs = [
  {
    id: 1,
    category: "COMPANY",
    title: "Everything You Need to Know About ROC Compliance for Pvt Ltd Companies",
    intro: "Introduction A Private Limited Company (Pvt Ltd) is one of the most preferred business structures in India...",
    image: "https://www.legalkart.com/frontend/client_base_web/legal_blogs_images/everything-you-need-to-know-about-roc-compliance-f-list.jpeg", 
    author: "LEGALKART EDITOR",
    date: "Aug 18, 2025",
    readTime: "04 min read",
    views: "40 Views",
  },
  {
    id: 2,
    category: "COMPANY",
    title: "Overtime Rules in India: Key Labour Laws Every Private Company Must Follow",
    intro: "Introduction In India’s rapidly evolving work culture—where private companies are constantly seeking higher productivity...",
    image: "https://www.legalkart.com/frontend/client_base_web/legal_blogs_images/overtime-rules-in-india-key-labour-laws-every-priv-list.jpeg", 
    author: "LEGALKART EDITOR",
    date: "Aug 14, 2025",
    readTime: "04 min read",
    views: "398 Views",
  },
  {
    id: 3,
    category: "IMMIGRATION",
    title: "Portugal Golden Visa for Indian Nationals: Eligibility, Benefits & Process (2025)",
    intro: "Introduction Over the last decade, the Portugal Golden Visa Program has emerged as one of the most popular residency schemes...",
    image: "https://www.legalkart.com/frontend/client_base_web/legal_blogs_images/everything-you-need-to-know-about-roc-compliance-f-list.jpeg", 
    author: "LEGALKART EDITOR",
    date: "Aug 12, 2025",
    readTime: "04 min read",
    views: "375 Views",
  },
  {
    id: 4,
    category: "CIVIL",
    title: "delhi-NCR Stray Dogs to Be Shifted to shelters: Supreme Court's Landmark Decision",
    intro: "Introduction A Private Limited Company (Pvt Ltd) is one of the most preferred business structures in India...",
    image: "https://www.legalkart.com/frontend/client_base_web/legal_blogs_images/delhi-ncr-stray-dogs-to-be-shifted-to-shelters-sup-list.jpeg", 
    author: "LEGALKART EDITOR",
    date: "Aug 18, 2025",
    readTime: "04 min read",
    views: "40 Views",
  },
  {
    id: 2,
    category: "CIVIL",
    title: "Bar Council of Delhi Warns: Social Media Posts Could Lead to Disciplinary Action",
    intro: "Introduction In India’s rapidly evolving work culture—where private companies are constantly seeking higher productivity...",
    image: "https://www.legalkart.com/frontend/client_base_web/legal_blogs_images/bar-council-of-delhi-warns-social-media-posts-coul-list.jpeg", 
    author: "LEGALKART EDITOR",
    date: "Aug 14, 2025",
    readTime: "04 min read",
    views: "398 Views",
  },
  {
    id: 3,
    category: "IMMIGRATION",
    title: "Portugal Golden Visa for Indian Nationals: Eligibility, Benefits & Process (2025)",
    intro: "Introduction Over the last decade, the Portugal Golden Visa Program has emerged as one of the most popular residency schemes...",
    image: "https://www.legalkart.com/frontend/client_base_web/legal_blogs_images/breach-of-contract-vs.-breach-of-trust-key-legal-d-list.jpeg", 
    author: "LEGALKART EDITOR",
    date: "Aug 12, 2025",
    readTime: "04 min read",
    views: "375 Views",
  },
];

export default function BlogPage() {
  return (
    <>
      <section className="py-12 bg-white">
        {/* Page Title */}
        <div className="max-w-5xl mx-auto px-4">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Blog</h1>
          <p className="text-gray-600 mb-6">
            <a href="/" className="text-[#FF9B00] hover:underline">Home</a>
            <span> » </span>
            <span className="text-blue-600 font-medium">Blogs</span>
          </p>

          {/* Search Bar */}
          <div className="flex justify-center mb-10">
            <div className="flex w-full md:w-2/3 lg:w-1/2 shadow-md rounded-full overflow-hidden border">
              <input
                type="text"
                placeholder="Search topic here..."
                className="flex-grow px-5 py-3 outline-none text-gray-700"
              />
              <button className="bg-[#FF9B00] px-5 flex items-center justify-center text-white">
                <Search className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Frequent Topics */}
          <h2 className="text-2xl font-semibold text-center text-gray-800 mb-6">
            Frequent Topics
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {topics.map((topic, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md text-sm cursor-pointer hover:bg-[#FF9B00] transition"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <div key={blog.id} className="bg-white rounded-lg overflow-hidden">
              {/* Image */}
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-48 object-cover rounded-md transition-transform duration-300 hover:scale-105 hover:shadow-lg cursor-pointer"
              />

              {/* Category */}
              <span className="inline-block mt-3 ml-2 text-xs font-semibold text-blue-600 bg-blue-100 px-2 py-1 rounded">
                {blog.category}
              </span>

              {/* Content */}
              <div className="p-3">
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {blog.title}
                </h3>
                <p className="text-sm text-gray-600 line-clamp-3">{blog.intro}</p>
              </div>

              {/* Footer */}
              <div className="flex items-center gap-3 px-3 pb-4">
                <img
                  src="https://themewagon.github.io/justlaw/assets/img/logo/logo.png"
                  alt="author"
                  className="w-8 h-8 rounded-full"
                />
                <div className="text-sm text-gray-600">
                  <p className="font-medium">{blog.author}</p>
                  <p className="text-xs text-gray-500">
                    Last Updated: {blog.date} • {blog.readTime} • {blog.views}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}