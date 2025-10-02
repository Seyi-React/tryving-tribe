import React from 'react'

const Shop = () => {
  return (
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
  )
}

export default Shop
