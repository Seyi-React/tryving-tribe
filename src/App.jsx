import React, { useState, useEffect } from 'react';
import { Camera, ChevronLeft, ChevronRight, Plus, Minus, Menu, X } from 'lucide-react';

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [heroImage, setHeroImage] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Hero image rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setHeroImage((prev) => (prev + 1) % 3);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (sectionId) => {
    setCurrentPage('home');
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
    setMobileMenuOpen(false);
  };

  // Navbar Component
  const Navbar = () => (
    <div className="sticky top-4 z-50 px-4 md:px-8">
      <div className="bg-white rounded-full shadow-lg max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
            <span className="text-white text-xl">⚙</span>
          </div>
          <span className="font-bold hidden sm:block">Tryving Trybe</span>
        </div>

        <div className="hidden lg:flex items-center gap-6">
          <button onClick={() => scrollToSection('about')} className="hover:text-purple-600 transition">About us</button>
          <button onClick={() => setCurrentPage('shop')} className="hover:text-purple-600 transition">Shop</button>
          <button onClick={() => setCurrentPage('events')} className="hover:text-purple-600 transition">Events</button>
          <button onClick={() => setCurrentPage('academy')} className="hover:text-purple-600 transition">Academy</button>
          <button onClick={() => setCurrentPage('foundation')} className="hover:text-purple-600 transition">Foundation</button>
        </div>

        <button className="hidden lg:block bg-black text-white px-6 py-2 rounded-full hover:bg-gray-800 transition">
          Join The Community
        </button>

        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden">
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-white rounded-2xl shadow-xl mt-2 p-6 max-w-7xl mx-auto">
          <div className="flex flex-col gap-4">
            <button onClick={() => scrollToSection('about')} className="text-left hover:text-purple-600 transition">About us</button>
            <button onClick={() => setCurrentPage('shop')} className="text-left hover:text-purple-600 transition">Shop</button>
            <button onClick={() => setCurrentPage('events')} className="text-left hover:text-purple-600 transition">Events</button>
            <button onClick={() => setCurrentPage('academy')} className="text-left hover:text-purple-600 transition">Academy</button>
            <button onClick={() => setCurrentPage('foundation')} className="text-left hover:text-purple-600 transition">Foundation</button>
            <button className="bg-black text-white px-6 py-2 rounded-full hover:bg-gray-800 transition">
              Join The Community
            </button>
          </div>
        </div>
      )}
    </div>
  );

  // Hero Section
  const HeroSection = () => {
    const heroImages = [
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400',
      'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400',
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400',
    ];

    return (
      <div className="bg-black text-white min-h-screen flex items-center py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8 w-full">
          <div className="text-center space-y-8">
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold leading-tight">
              A Community Built for <span className="text-purple-400">Growth</span>
              <br />
              and <span className="text-purple-400">Connection</span>
            </h1>

            <div className="flex items-center justify-center gap-4 text-sm md:text-base">
              <span>🌟</span>
              <p className="max-w-2xl">
                At Tryving Trybe, community is at the heart of everything. Empowering growth, creativity, and real impact.
              </p>
              <span>💡</span>
            </div>

            <div className="grid grid-cols-3 md:grid-cols-6 gap-3 md:gap-4 mt-12 max-w-5xl mx-auto">
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className="aspect-square bg-gray-700 rounded-lg overflow-hidden transition-all duration-500"
                  style={{
                    opacity: 0.3 + (Math.random() * 0.7),
                    transform: `scale(${0.9 + Math.random() * 0.2})`,
                  }}
                >
                  <img
                    src={heroImages[heroImage]}
                    alt="Community"
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
              <button className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-200 transition">
                Join The Community
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-black transition">
                Visit The Store
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // About Section
  const AboutSection = () => (
    <div id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="grid grid-cols-2 gap-4">
            <div className="h-48 md:h-56 bg-gray-300 rounded-lg overflow-hidden">
              <img src="https://images.unsplash.com/photo-1560439513-74b037a25d84?w=400" className="w-full h-full object-cover" />
            </div>
            <div className="h-48 md:h-56 bg-gray-300 rounded-lg overflow-hidden">
              <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400" className="w-full h-full object-cover" />
            </div>
            <div className="h-48 md:h-56 bg-gray-300 rounded-lg overflow-hidden">
              <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400" className="w-full h-full object-cover" />
            </div>
            <div className="h-48 md:h-56 bg-gray-300 rounded-lg overflow-hidden">
              <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400" className="w-full h-full object-cover" />
            </div>
          </div>

          <div className="space-y-6">
            <p className="text-purple-500 font-semibold">A BIT</p>
            <h2 className="text-4xl md:text-5xl font-bold">ABOUT US</h2>
            <p className="text-gray-600 leading-relaxed">
              Tryving Trybe is a vibrant community dedicated to fostering personal and professional growth for individuals who dare to dream bigger.
            </p>
            <p className="text-gray-600 leading-relaxed">
              More than a network, it is a launchpad where ambitions are nurtured into remarkable achievements.
            </p>
            <button className="bg-black text-white px-8 py-3 rounded-full font-semibold hover:bg-gray-800 transition">
              More about us
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // What We Offer Section
  const WhatWeOfferSection = () => (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">WHY JOIN THE TRYBE</h2>
          <p className="text-gray-600">Discover the value of a community built for your growth.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: '🤝', title: 'Meaningful Networking', desc: 'Connect with like-minded individuals and build relationships that drive growth and success.' },
            { icon: '📚', title: 'Skill Development', desc: 'Access workshops, courses, and resources to enhance your skills and stay ahead in your field.' },
            { icon: '🎁', title: 'Exclusive Resources', desc: 'Gain access to tools, templates, and materials curated specifically for community members.' },
          ].map((item, i) => (
            <div key={i} className="bg-gray-50 p-8 rounded-xl hover:shadow-lg transition">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center text-3xl mb-6">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Merchandise Section
  const MerchandiseSection = () => (
    <div className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <p className="text-purple-500 font-semibold mb-2">THE GOOD STUFF</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">OUR MERCHANDISE STORE</h2>
          <p className="text-gray-600">Minimal. Bold. Distinct, designed for the Community.</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { name: 'Cap', img: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400' },
            { name: 'T-Shirt', img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400' },
            { name: 'Hoodie', img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400' },
            { name: 'Tote Bag', img: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400' },
          ].map((item, i) => (
            <div key={i} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition">
              <div className="h-64 bg-gray-200">
                <img src={item.img} className="w-full h-full object-cover" />
              </div>
              <div className="p-4">
                <p className="font-semibold">{item.name}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-black text-white px-10 py-3 rounded-full font-semibold hover:bg-gray-800 transition">
            Visit the store
          </button>
        </div>
      </div>
    </div>
  );

  // Initiatives Section
  const InitiativesSection = () => (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <p className="text-purple-500 font-semibold mb-2">FOR THE PEOPLE</p>
          <h2 className="text-4xl md:text-5xl font-bold">OUR INITIATIVES</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="relative h-80 rounded-xl overflow-hidden group">
            <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
              <h3 className="text-white text-3xl font-bold">ACADEMY</h3>
              <button className="bg-white text-black px-6 py-2 rounded-full font-semibold hover:bg-gray-200 transition">
                Check it out
              </button>
            </div>
          </div>

          <div className="relative h-80 rounded-xl overflow-hidden group">
            <img src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
              <h3 className="text-white text-3xl font-bold">FOUNDATION</h3>
              <button className="bg-white text-black px-6 py-2 rounded-full font-semibold hover:bg-gray-200 transition">
                Check it out
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Events Section with Marquee
  const EventsSection = () => {
    const events = [
      { title: 'Leveraging Social Media for Personal Branding', platform: 'X (Formerly Twitter) Space', color: 'bg-orange-400' },
      { title: 'Thriving in Web3 as a Content Creator', platform: 'X Space', color: 'bg-purple-400' },
      { title: 'Thriving Under Pressure', platform: 'Google Meet', color: 'bg-pink-400' },
      { title: 'Tech Career Workshop', platform: 'Discord', color: 'bg-blue-400' },
    ];

    return (
      <div className="py-20 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-8 mb-12">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">EVENTS</h2>
            <p className="text-gray-600">Be part of impactful events designed to foster collaboration and progress.</p>
          </div>
        </div>

        <div className="relative overflow-hidden">
          <div className="flex gap-6 animate-marquee">
            {[...events, ...events, ...events].map((event, i) => (
              <div key={i} className="flex-shrink-0 w-80 bg-white rounded-xl shadow-lg overflow-hidden">
                <div className={`h-48 ${event.color} relative`}>
                  <img src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400" className="w-full h-full object-cover opacity-80" />
                  <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-sm font-semibold">
                    Live call
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-lg mb-2">{event.title}</h3>
                  <p className="text-gray-600 text-sm">{event.platform}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <button className="bg-black text-white px-10 py-3 rounded-full font-semibold hover:bg-gray-800 transition">
            See all events
          </button>
        </div>

        <style>{`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee {
            animation: marquee 40s linear infinite;
          }
          .animate-marquee:hover {
            animation-play-state: paused;
          }
        `}</style>
      </div>
    );
  };

  // Testimonials Section
  const TestimonialsSection = () => {
    const testimonials = [
      { name: 'Voice', location: 'Lagos, Nigeria', text: 'Joining Tryving Trybe has been one of the best decisions in my growth journey so far. It is truly a community but a family of visionaries. I have grown both personally and professionally thanks to the connections I have made here. The encouragement and support I receive here has pushed me to stay consistent and never give up, even during tough days.' },
      { name: 'Kaothar', location: 'Lagos, Nigeria', text: 'The trybe has impacted me in ways I can never imagine. I have met like minded people in my field who can help me grow and other smart people in various fields that can also help impact my tech journey.' },
      { name: 'Haleema', location: 'Lagos, Nigeria', text: 'Tryving Trybe has done a number on me, in the best way. It has kept me inspired, not just by contents, but by people. Seeing others push forward, share their wins and lessons, and cheer one another on? That is done a billionair. But beyond that, I have grown in self-awareness, no pressure to impress, just a steady and supportive space to evolve.' },
    ];

    return (
      <div className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <p className="text-purple-500 font-semibold mb-2">TESTIMONIALS</p>
            <h2 className="text-4xl md:text-5xl font-bold">WHAT COMMUNITY MEMBERS ARE SAYING</h2>
          </div>

          <div className="relative bg-gray-50 rounded-2xl p-8 md:p-12 min-h-96">
            <p className="text-lg md:text-xl leading-relaxed mb-8">{testimonials[testimonialIndex].text}</p>
            
            <div className="flex flex-col items-center space-y-3">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full" />
              <p className="font-bold text-xl">{testimonials[testimonialIndex].name}</p>
              <p className="text-gray-600">{testimonials[testimonialIndex].location}</p>
            </div>

            <div className="absolute bottom-6 right-6 flex gap-2">
              <button
                onClick={() => setTestimonialIndex((testimonialIndex - 1 + testimonials.length) % testimonials.length)}
                className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 transition"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() => setTestimonialIndex((testimonialIndex + 1) % testimonials.length)}
                className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 transition"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // FAQ Section
  const FAQSection = () => {
    const faqs = [
      { q: 'Is Tryving Trybe a tech community?', a: 'While we have many tech enthusiasts, Tryving Trybe welcomes individuals from all fields who are passionate about growth and connection.' },
      { q: 'Who can join Tryving Trybe?', a: 'Anyone who is passionate about personal and professional growth is welcome to join our community. We embrace diversity and welcome members from all backgrounds.' },
      { q: 'What benefits do members enjoy?', a: 'Members get access to networking opportunities, skill development programs, exclusive resources, community events, mentorship, and a supportive environment for growth.' },
      { q: 'Do I need prior experience or specific skills to be part of the trybe?', a: 'No prior experience is needed. We welcome individuals at all stages of their journey, from beginners to experts. What matters most is your willingness to learn and grow.' },
    ];

    return (
      <div className="py-20 bg-black text-white">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">FREQUENTLY ASKED QUESTIONS</h2>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-white/30 rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full px-6 py-5 flex items-center justify-between hover:bg-white/5 transition"
                >
                  <span className="font-semibold text-left">{faq.q}</span>
                  {openFaq === i ? <Minus size={20} /> : <Plus size={20} />}
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5 text-gray-300">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-16 space-y-6">
            <h3 className="text-2xl font-bold">Still have questions?</h3>
            <p className="text-gray-400">We're here for you. If you don't find your answer above, our trybe is just a message away.</p>
            <button className="bg-white text-black px-10 py-3 rounded-full font-semibold hover:bg-gray-200 transition">
              Contact us
            </button>
          </div>
        </div>
      </div>
    );
  };

  // CTA Section
  const CTASection = () => (
    <div className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 md:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
          Ready To <span className="text-purple-500">Connect, Create</span> and <span className="text-purple-500">Thrive</span>?
          <br />
          You Are Just A Click Away!
        </h2>

        <div className="flex justify-center gap-6 mb-12">
          <div className="w-24 h-24 bg-purple-200 rounded-full" />
          <div className="w-24 h-24 bg-orange-200 rounded-full" />
        </div>

        <button className="bg-black text-white px-12 py-4 rounded-full text-lg font-semibold hover:bg-gray-800 transition">
          Join The Trybe
        </button>
      </div>
    </div>
  );

  // Footer
  const Footer = () => (
    <footer className="bg-black text-white py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Subscribe to our newsletter</h3>
            <p className="text-gray-400 text-sm">
              Stay connected with Tryving Trybe. Get the latest updates, inspiring stories, and opportunities delivered straight to your inbox. Be the first to know, never miss a moment.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-white/10 border border-white/20 rounded-full px-6 py-3 focus:outline-none focus:border-white/40"
              />
              <button className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-200 transition">
                Subscribe
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                <span className="text-black text-2xl">⚙</span>
              </div>
              <h3 className="text-2xl font-bold">Tryving<br/>Trybe</h3>
            </div>
            <div className="flex gap-4">
              <button className="w-10 h-10 hover:bg-white/10 rounded-full transition">📷</button>
              <button className="w-10 h-10 hover:bg-white/10 rounded-full transition">💼</button>
              <button className="w-10 h-10 hover:bg-white/10 rounded-full transition">𝕏</button>
              <button className="w-10 h-10 hover:bg-white/10 rounded-full transition">📘</button>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Get in touch with us</h4>
            <p className="text-gray-400">Tryving@trybe@gmail.com</p>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 text-center text-gray-400 text-sm">
          © TryvingTrybe 2025. All rights reserved.
        </div>
      </div>
    </footer>
  );

  // Home Page
  const HomePage = () => (
    <>
      <HeroSection />
      <AboutSection />
      <WhatWeOfferSection />
      <MerchandiseSection />
      <InitiativesSection />
      <EventsSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
    </>
  );

  // Other Pages
  const OtherPages = {
    shop: (
      <div className="min-h-screen py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h1 className="text-5xl font-bold mb-8">Shop</h1>
          <p className="text-xl text-gray-600 mb-12">Explore our merchandise collection</p>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-gray-100 rounded-xl p-8 text-center">
                <div className="w-full h-64 bg-gray-300 rounded-lg mb-4" />
                <h3 className="text-xl font-bold">Product {i}</h3>
                <p className="text-gray-600 mt-2">Coming soon</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    events: (
      <div className="min-h-screen py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h1 className="text-5xl font-bold mb-8">Events</h1>
          <p className="text-xl text-gray-600 mb-12">Join our upcoming events and workshops</p>
          <div className="grid md:grid-cols-2 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl p-8">
                <h3 className="text-2xl font-bold mb-4">Upcoming Event {i}</h3>
                <p className="text-gray-700 mb-4">Details coming soon...</p>
                <button className="bg-black text-white px-6 py-2 rounded-full">Learn More</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    academy: (
      <div className="min-h-screen py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h1 className="text-5xl font-bold mb-8">Academy</h1>
          <p className="text-xl text-gray-600 mb-12">Learn and grow with our courses and workshops</p>
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Coming Soon</h2>
            <p className="text-gray-600">Our academy is launching soon with exciting courses!</p>
          </div>
        </div>
      </div>
    ),
    foundation: (
      <div className="min-h-screen py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h1 className="text-5xl font-bold mb-8">Foundation</h1>
          <p className="text-xl text-gray-600 mb-12">Making a positive impact in our community</p>
          <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-gray-600">Empowering communities through education and support</p>
          </div>
        </div>
      </div>
    ),
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      {currentPage === 'home' ? <HomePage /> : OtherPages[currentPage]}
      <Footer />
    </div>
  );
};

export default App;