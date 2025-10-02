import React from "react";

const Foundation = () => {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <h1 className="text-5xl font-bold mb-8">Foundation</h1>
        <p className="text-xl text-gray-600 mb-12">
          Making a positive impact in our community
        </p>
        <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
          <p className="text-gray-600">
            Empowering communities through education and support
          </p>
        </div>
      </div>
    </div>
  );
};

export default Foundation;
