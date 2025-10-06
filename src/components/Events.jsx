import React, { useState } from 'react';

const Events = () => {



   const [selectedEventType, setSelectedEventType] = useState('All Events');
  const [selectedLocation, setSelectedLocation] = useState('All Locations');

  // Sample events data
  const events = [
    {
      id: 1,
      type: 'VIRTUAL',
      location: 'Online',
      title: 'Leveraging Social Media for Personal Branding',
      date: 'Friday 8th August, 2025',
      time: '6:30PM',
      speaker1: 'Esewuche Adegoke',
      speaker2: 'Alaran Khaeerat',
      image: 'https://via.placeholder.com/300x400/FF69B4/FFFFFF?text=Event+1'
    },
    {
      id: 2,
      type: 'VIRTUAL',
      location: 'Online',
      title: 'Leveraging Social Media for Personal Branding',
      date: 'Friday 8th August, 2025',
      time: '6:30PM',
      speaker1: 'Esewuche Adegoke',
      speaker2: 'Alaran Khaeerat',
      image: 'https://via.placeholder.com/300x400/FF69B4/FFFFFF?text=Event+2'
    },
    {
      id: 3,
      type: 'PHYSICAL',
      location: 'Lagos',
      title: 'Leveraging Social Media for Personal Branding',
      date: 'Friday 8th August, 2025',
      time: '6:30PM',
      speaker1: 'Esewuche Adegoke',
      speaker2: 'Alaran Khaeerat',
      image: 'https://via.placeholder.com/300x400/FF69B4/FFFFFF?text=Event+3'
    },
    {
      id: 4,
      type: 'PHYSICAL',
      location: 'Lagos',
      title: 'Thriving in Web3 as a Content Creator',
      date: 'Sunday 20th July, 2025',
      time: '3:30PM',
      speaker1: 'Esewuche Adegoke',
      speaker2: 'gdamfGodess',
      image: 'https://via.placeholder.com/300x400/98FB98/000000?text=Event+4'
    },
    {
      id: 5,
      type: 'VIRTUAL',
      location: 'Online',
      title: 'Thriving Under Pressure: Black Ladies Tell Their Stories',
      date: 'Sunday 20th July, 2025',
      time: '3:30PM',
      speaker1: 'Esewuche Adegoke',
      speaker2: 'Alexander Raymond Mensheke',
      image: 'https://via.placeholder.com/300x400/FFA07A/000000?text=Event+5'
    },
    {
      id: 6,
      type: 'VIRTUAL',
      location: 'Online',
      title: 'Ileya Gists',
      date: '16th July, 2025',
      time: '8:30PM',
      speaker1: 'Esewuche Adegoke',
      image: 'https://via.placeholder.com/300x400/FF1493/FFFFFF?text=Event+6'
    }
  ];

  const filteredEvents = events.filter(event => {
    const matchesEventType = selectedEventType === 'All Events' || event.type === selectedEventType;
    const matchesLocation = selectedLocation === 'All Locations' || event.location === selectedLocation;
    return matchesEventType && matchesLocation;
  });
  return (
    <div className="w-full">
      {/* Hero Section with Gradient */}
      <section className="bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 text-white px-8 py-24">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Stay Connected With Events That<br />
            Inspire Growth and Collaboration.
          </h1>
          <p className="text-xl text-white/90">
            Every event is a chance to learn, share, and thrive together.
          </p>
        </div>
      </section>

      {/* Filters Section */}
      <section className="bg-white px-8 py-8 border-b">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-6">
          {/* Event Type Filter */}
          <div className="relative">
            <select 
              value={selectedEventType}
              onChange={(e) => setSelectedEventType(e.target.value)}
              className="appearance-none bg-white border-b-2 border-gray-300 px-4 py-2 pr-10 text-gray-700 font-medium focus:outline-none focus:border-purple-500 cursor-pointer"
            >
              <option>All Events</option>
              <option>VIRTUAL</option>
              <option>PHYSICAL</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          {/* Location Filter */}
          <div className="relative">
            <select 
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="appearance-none bg-white border-b-2 border-gray-300 px-4 py-2 pr-10 text-gray-700 font-medium focus:outline-none focus:border-purple-500 cursor-pointer"
            >
              <option>All Locations</option>
              <option>Online</option>
              <option>Lagos</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="bg-gray-50 px-8 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map((event) => (
              <div key={event.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition">
                {/* Event Badge */}
                <div className="flex items-center justify-between px-4 py-3 bg-gray-50">
                  <span className="font-bold text-gray-800">{event.type}</span>
                  <span className="text-purple-600 text-xl">🎯</span>
                </div>

                {/* Event Image */}
                <div className="relative">
                  <img 
                    src={event.image} 
                    alt={event.title}
                    className="w-full h-64 object-cover"
                  />
                </div>

                {/* Register Button */}
                <div className="px-4 py-6 flex justify-center">
                  <button className="bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition">
                    {event.type === 'VIRTUAL' && event.id <= 3 ? 'Register now' : 
                     event.type === 'PHYSICAL' && event.id === 4 ? 'Register now' :
                     'Play recording'}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* No Results Message */}
          {filteredEvents.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-500 text-xl">No events found matching your filters.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Events
