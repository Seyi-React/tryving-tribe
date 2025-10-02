import React from 'react'

const Events = () => {
  return (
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
  )
}

export default Events
