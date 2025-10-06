import React from "react";

const Foundation = () => {
  return (
    <div className="w-full">
      {/* Hero Section - Black Background */}
      <section className="bg-black text-white px-8 py-20 min-h-screen flex flex-col justify-center">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-6xl font-bold mb-6">
            Tryving Trybe<br />Foundation
          </h1>
          <p className="text-gray-400 text-lg mb-8 max-w-xl">
            Thriving Trybe is a vibrant community dedicated Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
          <button className="bg-white text-black px-8 py-3 rounded-full font-medium hover:bg-gray-200 transition">
            Support The Foundation
          </button>
        </div>
      </section>

      {/* Mission & Vision Section - White Background */}
      <section className="bg-white px-8 py-20 relative">
        <div className="max-w-6xl mx-auto">
          {/* Decorative flower - left */}
          <div className="absolute left-0 top-32 w-48 h-48 opacity-30">
            <svg viewBox="0 0 200 200" className="w-full h-full">
              <circle cx="100" cy="60" r="35" fill="#D8BFD8" />
              <circle cx="140" cy="100" r="35" fill="#D8BFD8" />
              <circle cx="100" cy="140" r="35" fill="#D8BFD8" />
              <circle cx="60" cy="100" r="35" fill="#D8BFD8" />
              <circle cx="100" cy="100" r="35" fill="#D8BFD8" />
              <ellipse cx="100" cy="150" rx="15" ry="40" fill="#E6E6FA" />
            </svg>
          </div>

          {/* Decorative flower - right */}
          <div className="absolute right-0 top-32 w-48 h-48 opacity-30">
            <svg viewBox="0 0 200 200" className="w-full h-full">
              <circle cx="100" cy="60" r="35" fill="#FFD7BE" />
              <circle cx="140" cy="100" r="35" fill="#FFD7BE" />
              <circle cx="100" cy="140" r="35" fill="#FFD7BE" />
              <circle cx="60" cy="100" r="35" fill="#FFD7BE" />
              <circle cx="100" cy="100" r="35" fill="#FFD7BE" />
              <ellipse cx="100" cy="150" rx="15" ry="40" fill="#FFE4D1" />
            </svg>
          </div>

          <div className="grid md:grid-cols-2 gap-16 mb-20 relative z-10">
            {/* Our Mission */}
            <div className="text-center">
              <div className="text-orange-500 text-4xl mb-6">✦</div>
              <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
              <p className="text-gray-600 leading-relaxed">
                Lorem ipsum dolor sit amet consectetur. Morbi nibh eu aliquam non dictumst. Semper etiam auctot.orem ipsum dolor sit amet consectetur. Morbi nibh eu aliquam non dictumst. Semper etiam aucto
              </p>
            </div>

            {/* Our Vision */}
            <div className="text-center">
              <div className="text-purple-500 text-4xl mb-6">✦</div>
              <h2 className="text-3xl font-bold mb-6">Our Vision</h2>
              <p className="text-gray-600 leading-relaxed">
                Lorem ipsum dolor sit amet consectetur. Morbi nibh eu aliquam non dictumst. Semper etiam auctot.orem ipsum dolor sit amet consectetur. Morbi nibh eu aliquam non dictumst. Semper etiam aucto
              </p>
            </div>
          </div>

          {/* Tagline */}
          <div className="text-center max-w-2xl mx-auto mb-32">
            <p className="text-xl italic text-gray-700">
              Equipping individuals with knowledge to thrive<br />
              in their careers and communities.
            </p>
          </div>
        </div>
      </section>

      {/* SDG Alignment Section */}
      <section className="bg-gradient-to-b from-white to-purple-50 px-8 py-20">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">SDG ALIGNMENT</h2>
          <p className="text-gray-600 mb-12 max-w-3xl mx-auto">
            Thriving Trybe Foundation contributes to the United Nations Sustainable Development Goals by focusing on education, growth, and innovation.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {/* SDG 4 */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition">
              <div className="text-left">
                <div className="text-pink-500 font-bold text-xl mb-2">SDG 4</div>
                <h3 className="font-bold text-lg mb-3">Quality Education</h3>
                <p className="text-gray-600 text-sm">
                  We provide learning resources, training, and opportunities that empower young people to develop their skills and knowledge.
                </p>
              </div>
            </div>

            {/* SDG 8 */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition">
              <div className="text-left">
                <div className="text-pink-500 font-bold text-xl mb-2">SDG 8</div>
                <h3 className="font-bold text-lg mb-3">Decent Work & Economic Growth</h3>
                <p className="text-gray-600 text-sm">
                  We support workforce development, the capacity to create sustainable livelihoods and contribute meaningfully to the economy.
                </p>
              </div>
            </div>

            {/* SDG 9 */}
            <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition">
              <div className="text-left">
                <div className="text-pink-500 font-bold text-xl mb-2">SDG 9</div>
                <h3 className="font-bold text-lg mb-3">Innovation & Infrastructure</h3>
                <p className="text-gray-600 text-sm">
                  We encourage innovation and foster initiatives that strengthen communities through creativity, collaboration, and new ideas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Foundation;
