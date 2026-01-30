import React from 'react';

const Home = ({ onStart }) => {
  return (
    <div className="relative h-screen w-full bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1920&auto=format&fit=crop')" }}>
      {/* Dark Overlay to make text readable */}
      <div className="absolute inset-0 bg-black bg-opacity-60"></div>

      {/* Content Container */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
        
        <h1 className="text-6xl font-bold mb-4 tracking-tight">
          Cafe Minimalist
        </h1>
        
        <p className="text-xl mb-8 text-gray-200 max-w-lg">
          Experience the art of coffee in the heart of the city. 
          Fresh ingredients, sustainable sourcing, and a transparent menu.
        </p>

        {/* The Button to open your Menu */}
        <button 
          onClick={onStart}
          className="px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-full text-lg transition-all transform hover:scale-105 shadow-lg"
        >
          View Our Menu
        </button>

        {/* Footer Info */}
        <div className="absolute bottom-10 flex flex-col md:flex-row gap-8 text-sm text-gray-300">
          <div>
            <span className="block font-bold text-white">📍 Location</span>
            123 Brew Street, Guwahati, Assam
          </div>
          <div>
            <span className="block font-bold text-white">⏰ Open Daily</span>
            8:00 AM - 10:00 PM
          </div>
          <div>
            <span className="block font-bold text-white">📞 Contact</span>
            +91 98765 43210
          </div>
        </div>

      </div>
    </div>
  );
};

export default Home;