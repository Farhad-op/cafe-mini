import { useState, useEffect } from 'react';
import MenuCard from './components/MenuCard';
import Home from './components/Home';

function App() {
  const [menuItems, setMenuItems] = useState([]);
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    fetch('http://localhost:5000/api/menu')
      .then(response => response.json())
      .then(data => setMenuItems(data))
      .catch(error => console.error('Error fetching menu:', error));
  }, []);

  // 1. If showMenu is FALSE, show the Home Page
  if (!showMenu) {
    return <Home onStart={() => setShowMenu(true)} />;
  }

  // 2. If showMenu is TRUE, show the Menu Grid with cozy nature background
  return (
    <div 
      className="min-h-screen py-12 px-5 relative overflow-hidden"
      style={{
        background: 'linear-gradient(to bottom, #e0f2fe 0%, #f0f9ff 50%, #fef3c7 100%)',
      }}
    >
      {/* Animated floating petals */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Petal 1 */}
        <div 
          className="absolute animate-float-slow"
          style={{
            top: '10%',
            left: '15%',
            animation: 'float 20s infinite ease-in-out',
          }}
        >
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <ellipse cx="20" cy="20" rx="12" ry="18" fill="#fda4af" opacity="0.4" transform="rotate(45 20 20)"/>
          </svg>
        </div>

        {/* Petal 2 */}
        <div 
          className="absolute animate-float-slow"
          style={{
            top: '30%',
            right: '20%',
            animation: 'float 25s infinite ease-in-out 5s',
          }}
        >
          <svg width="35" height="35" viewBox="0 0 35 35" fill="none">
            <ellipse cx="17.5" cy="17.5" rx="10" ry="15" fill="#fbcfe8" opacity="0.5" transform="rotate(-30 17.5 17.5)"/>
          </svg>
        </div>

        {/* Petal 3 */}
        <div 
          className="absolute animate-float-slow"
          style={{
            top: '60%',
            left: '10%',
            animation: 'float 22s infinite ease-in-out 10s',
          }}
        >
          <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
            <ellipse cx="15" cy="15" rx="8" ry="14" fill="#fecdd3" opacity="0.4" transform="rotate(60 15 15)"/>
          </svg>
        </div>

        {/* Petal 4 */}
        <div 
          className="absolute animate-float-slow"
          style={{
            top: '70%',
            right: '15%',
            animation: 'float 18s infinite ease-in-out 3s',
          }}
        >
          <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
            <ellipse cx="19" cy="19" rx="11" ry="16" fill="#fda4af" opacity="0.3" transform="rotate(120 19 19)"/>
          </svg>
        </div>

        {/* Petal 5 */}
        <div 
          className="absolute animate-float-slow"
          style={{
            top: '20%',
            left: '70%',
            animation: 'float 24s infinite ease-in-out 7s',
          }}
        >
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <ellipse cx="16" cy="16" rx="9" ry="13" fill="#fbcfe8" opacity="0.4" transform="rotate(-60 16 16)"/>
          </svg>
        </div>
      </div>

      {/* Decorative trees in corners */}
      <div className="absolute bottom-0 left-0 opacity-20 pointer-events-none">
        <svg width="200" height="300" viewBox="0 0 200 300" fill="none">
          {/* Tree trunk */}
          <rect x="85" y="200" width="30" height="100" fill="#78350f" rx="5"/>
          {/* Tree foliage */}
          <ellipse cx="100" cy="180" rx="60" ry="70" fill="#166534" opacity="0.6"/>
          <ellipse cx="100" cy="150" rx="50" ry="60" fill="#15803d" opacity="0.7"/>
          <ellipse cx="100" cy="120" rx="40" ry="50" fill="#16a34a" opacity="0.8"/>
        </svg>
      </div>

      <div className="absolute bottom-0 right-0 opacity-20 pointer-events-none">
        <svg width="180" height="280" viewBox="0 0 180 280" fill="none">
          {/* Tree trunk */}
          <rect x="75" y="190" width="30" height="90" fill="#78350f" rx="5"/>
          {/* Tree foliage */}
          <ellipse cx="90" cy="170" rx="55" ry="65" fill="#166534" opacity="0.6"/>
          <ellipse cx="90" cy="140" rx="45" ry="55" fill="#15803d" opacity="0.7"/>
          <ellipse cx="90" cy="115" rx="38" ry="48" fill="#16a34a" opacity="0.8"/>
        </svg>
      </div>

      {/* Decorative clouds */}
      <div className="absolute top-10 left-20 opacity-30 pointer-events-none">
        <svg width="120" height="60" viewBox="0 0 120 60" fill="none">
          <ellipse cx="30" cy="35" rx="25" ry="20" fill="white"/>
          <ellipse cx="55" cy="30" rx="30" ry="25" fill="white"/>
          <ellipse cx="85" cy="35" rx="28" ry="22" fill="white"/>
        </svg>
      </div>

      <div className="absolute top-32 right-32 opacity-25 pointer-events-none">
        <svg width="100" height="50" viewBox="0 0 100 50" fill="none">
          <ellipse cx="25" cy="30" rx="20" ry="18" fill="white"/>
          <ellipse cx="50" cy="25" rx="25" ry="20" fill="white"/>
          <ellipse cx="75" cy="30" rx="22" ry="18" fill="white"/>
        </svg>
      </div>

      {/* Subtle grass at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 opacity-15 pointer-events-none">
        <svg width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 1200 120" fill="none">
          <path d="M0,60 Q300,30 600,50 T1200,60 L1200,120 L0,120 Z" fill="#16a34a"/>
        </svg>
      </div>

      {/* Main content container */}
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Enhanced Header */}
        <div className="mb-12 relative">
          {/* Decorative top border */}
          <div className="h-2 bg-gradient-to-r from-transparent via-rose-400 to-transparent mb-8 rounded-full" />
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 bg-white/70 backdrop-blur-md rounded-3xl p-8 shadow-2xl border border-white/50">
            <div className="text-center md:text-left">
              <h1 
                className="text-6xl md:text-7xl font-black mb-3 text-transparent bg-clip-text bg-gradient-to-br from-amber-900 via-rose-700 to-green-900"
                style={{
                  textShadow: '3px 3px 6px rgba(120, 53, 15, 0.15), -2px -2px 4px rgba(255, 255, 255, 0.9)',
                  letterSpacing: '0.02em'
                }}
              >
                Our Menu
              </h1>
              <p 
                className="text-lg md:text-xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-green-800 to-amber-800"
                style={{
                  textShadow: '1px 1px 2px rgba(21, 128, 61, 0.1)'
                }}
              >
                🌸 Freshly prepared with love & care
              </p>
            </div>
            
            {/* Enhanced Back Button */}
            <button 
              onClick={() => setShowMenu(false)}
              className="group relative px-8 py-4 font-bold text-white rounded-2xl overflow-hidden
                         bg-gradient-to-br from-rose-500 via-pink-500 to-rose-600
                         hover:from-rose-400 hover:via-pink-400 hover:to-rose-500
                         shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
              style={{
                textShadow: '1px 1px 2px rgba(0, 0, 0, 0.3)'
              }}
            >
              <span className="relative z-10 flex items-center gap-2">
                <svg className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Home
              </span>
              {/* Button shine effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 group-hover:translate-x-full transition-transform duration-700" />
            </button>
          </div>

          {/* Decorative bottom accent */}
          <div className="flex justify-center mt-6 gap-2">
            <div className="w-3 h-3 rounded-full bg-gradient-to-br from-rose-400 to-rose-600 shadow-lg" />
            <div className="w-3 h-3 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 shadow-lg" />
            <div className="w-3 h-3 rounded-full bg-gradient-to-br from-green-400 to-green-600 shadow-lg" />
          </div>
        </div>

        {/* Menu Grid */}
        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {menuItems.map(item => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>

        {/* Decorative footer element */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 px-8 py-4 bg-white/60 backdrop-blur-sm rounded-full shadow-lg border border-white/70">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-5 h-5 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-900 to-green-900">
              Quality Guaranteed
            </span>
          </div>
        </div>
      </div>

      {/* Add floating animation keyframes */}
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          25% {
            transform: translateY(-30px) rotate(5deg);
          }
          50% {
            transform: translateY(-60px) rotate(-5deg);
          }
          75% {
            transform: translateY(-30px) rotate(3deg);
          }
        }
      `}</style>
    </div>
  );
}

export default App;