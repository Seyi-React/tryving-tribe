import React from 'react'

const Academy = () => {


   const courses = [
    {
      id: 1,
      title: 'UI/UX Design',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop',
      bgColor: 'from-indigo-900 to-purple-900'
    },
    {
      id: 2,
      title: 'Frontend Development',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop',
      bgColor: 'from-gray-900 to-gray-800'
    },
    {
      id: 3,
      title: 'Backend Development',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop',
      bgColor: 'from-blue-900 to-cyan-900'
    },
    {
      id: 4,
      title: 'Data Analysis',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
      bgColor: 'from-orange-900 to-amber-800'
    },
    {
      id: 5,
      title: 'Community Management',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop',
      bgColor: 'from-gray-800 to-gray-900'
    },
    {
      id: 6,
      title: 'Cyber Security',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=400&fit=crop',
      bgColor: 'from-blue-900 to-indigo-900'
    },
    {
      id: 7,
      title: 'Product Management',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
      bgColor: 'from-gray-800 to-slate-900'
    }
  ];
  return (
   <div className="w-full bg-white">
      {/* Hero Section */}
      <section className="px-8 py-20">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-purple-600">Learn. Grow. Thrive.</span>{' '}
            <span className="text-gray-900">Get Ready For The</span>
            <br />
            <span className="text-gray-900">Tryving Trybe Academy Launch!</span>
          </h1>
          <p className="text-gray-600 text-lg mb-8 max-w-3xl mx-auto">
            Our Academy is launching soon with structured tech courses. While we prepare, explore our free resources to level up your skills
          </p>
          <button className="bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition">
            Join The Community
          </button>
        </div>
      </section>

      {/* Image Gallery Section */}
      <section className="px-8 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6 relative">
            {/* Decorative stars */}
            <div className="absolute -left-8 top-20 text-purple-500 text-4xl">✦</div>
            <div className="absolute -right-8 top-10 text-orange-500 text-4xl">✦</div>
            
            <div className="rounded-2xl overflow-hidden h-80">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=500&fit=crop" 
                alt="Student 1"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition duration-300"
              />
            </div>
            <div className="rounded-2xl overflow-hidden h-80">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop" 
                alt="Student 2"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition duration-300"
              />
            </div>
            <div className="rounded-2xl overflow-hidden h-80">
              <img 
                src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=500&fit=crop" 
                alt="Student 3"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition duration-300"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Learning Resources Section */}
      <section className="px-8 py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <p className="text-purple-600 font-semibold mb-2 uppercase tracking-wide">LEARNING RESOURCES</p>
            <h2 className="text-4xl font-bold text-gray-900">LEARN WHILE YOU WAIT</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {courses.map((course) => (
              <div 
                key={course.id}
                className="relative rounded-2xl overflow-hidden h-64 group cursor-pointer"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${course.bgColor} opacity-90`}></div>
                <img 
                  src={course.image}
                  alt={course.title}
                  className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
                />
                <div className="absolute inset-0 flex flex-col justify-end p-8">
                  <h3 className="text-white text-3xl font-bold mb-4">{course.title}</h3>
                  <button className="bg-white text-black px-6 py-2 rounded-full font-medium hover:bg-gray-100 transition w-fit">
                    Start learning
                  </button>
                </div>
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Academy
