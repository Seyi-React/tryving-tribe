import React from "react";

const About = () => {
  return (
    <div className="space-y-20 py-20 bg-gray-50">
      <div className="relative h-[60vh] md:h-[70vh] bg-gradient-to-br from-purple-900 via-purple-700 to-green-800 flex items-center justify-center overflow-hidden">
        {/* Background Image Overlay */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1200"
            className="w-full h-full object-cover opacity-30"
            alt="Community"
          />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center text-white max-w-4xl px-4 md:px-8">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
            About Us
          </h1>
          <p className="text-base md:text-lg lg:text-xl leading-relaxed mb-8">
            Tryving Trybe is a vibrant community dedicated to fostering personal
            and professional growth for individuals who dare to dream bigger.
            More than a network, it is a launchpad where ambitions are nurtured
            into remarkable achievements.
          </p>
          <button className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-200 transition">
            Join the Trybe
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 bg-[#F2F2F2] py-20 rounded-3xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="grid grid-cols-2 gap-4">
            <div className="h-48 md:h-56 bg-gray-300 rounded-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1560439513-74b037a25d84?w=400"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="h-48 md:h-56 bg-gray-300 rounded-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="h-48 md:h-56 bg-gray-300 rounded-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="h-48 md:h-56 bg-gray-300 rounded-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="space-y-6">
            {/* <p className="text-purple-500 font-semibold">A BIT</p> */}
            <h2 className="text-4xl md:text-5xl font-bold"> OUR STORY</h2>
            <p className="text-gray-600 leading-relaxed">
              Tryving Trybe was born out of a passion to create more than just a
              network. It began as a vision to build a vibrant community where
              individuals can grow, connect, and learn together.
            </p>
            <p className="text-gray-600 leading-relaxed">
              From the start, our focus has been on people, providing the space,
              the support, and the spark that fuels courage and inspires
              passion. Today, Tryving Trybe is more than a community. It is a
              launchpad where ambitions are nurtured and transformed into
              remarkable achievements.
            </p>
          </div>
        </div>
      </div>

      <div className="py-20 bg-[#F2F2F2]">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-8 bg-white">
            {[
              {
                title: "Our Mission",
                desc: "Our mission is to empower aspiring professionals through collaboration, creativity, and growth. Providing a space to build skills, work on meaningful projects, and grow into impactful leaders.",
              },
              {
                title: "Our Vision",
                desc: "Our vision is to become a global community where people from diverse niches connect, collaborate, and thrive, to unlock collective potentials and shape impactful future.",
              },
              // { icon: '🎁', title: 'Exclusive Resources', desc: 'Gain access to tools, templates, and materials curated specifically for community members.' },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white-50 p-8  hover:shadow-lg transition"
              >
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">CORE VALUES</h2>
            {/* <p className="text-gray-600">Discover the value of a community built for your growth.</p> */}
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Growth",
                desc: "We are committed to continuous learning, self-improvement, and supporting one another to reach our fullest potential.",
              },
              {
                title: "Passion",
                desc: "We are driven by purpose and enthusiasm, fueling the courage to dream bigger and achieve more.",
              },
              {
                title: "Inclusion",
                desc: "We cultivate a safe, supportive, and inclusive community where everyone feels valued, connected, and celebrated.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white-50 p-8 rounded-xl hover:shadow-lg transition"
              >
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="py-20 bg-black">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center text-white">
          MEET OUR TEAM
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              name: "Cap",
              img: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400",
              role: "Founder & CEO",
            },
            {
              name: "T-Shirt",
              img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
              role: "Founder & CEO",
            },
            {
              name: "Hoodie",
              img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400",
              role: "Founder & CEO",
            },
            {
              name: "Tote Bag",
              img: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400",
              role: "Founder & CEO",
            },
            {
              name: "Cap",
              img: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400",
              role: "Founder & CEO",
            },
            {
              name: "T-Shirt",
              img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
              role: "Founder & CEO",
            },
            {
              name: "Hoodie",
              img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400",
              role: "Founder & CEO",
            },
            {
              name: "Tote Bag",
              img: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400",
              role: "Founder & CEO",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-black rounded-xl overflow-hidden shadow-md hover:shadow-xl transition"
            >
              <div className="h-64 bg-gray-200">
                <img src={item.img} className="w-full h-full object-cover" />
              </div>
              <div className="p-4">
                <p className="font-semibold text-white">{item.name}</p>
                <p className="text-orange-600">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
