import React, { useState } from 'react';

const MenuCard = ({ item }) => {
  const [isSelected, setIsSelected] = useState(false);

  return (
    <div 
      onClick={() => setIsSelected(!isSelected)}
      className={`
        relative rounded-2xl overflow-hidden cursor-pointer
        transform transition-all duration-500 ease-out
        ${isSelected 
          ? 'scale-105 shadow-2xl ring-4 ring-amber-600 ring-opacity-50' 
          : 'hover:scale-102 shadow-lg hover:shadow-xl'
        }
      `}
      style={{
        background: isSelected 
          ? 'linear-gradient(135deg, #f5f3ef 0%, #e8dcc8 100%)'
          : 'linear-gradient(135deg, #faf9f7 0%, #f0ebe3 100%)'
      }}
    >
      {/* Selection indicator */}
      {isSelected && (
        <div className="absolute top-3 right-3 z-10 bg-amber-700 text-white rounded-full p-2 shadow-lg animate-bounce">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </div>
      )}

      {/* Image with overlay */}
      <div className="h-52 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent z-10" />
        <img 
          src={item.image}
          alt={item.name} 
          className={`
            w-full h-full object-cover transition-all duration-700
            ${isSelected ? 'scale-110 brightness-105' : 'hover:scale-105'}
          `}
        />
      </div>

      {/* Content */}
      <div className="p-6 relative">
        {/* Decorative element */}
        <div className="absolute top-0 left-6 w-16 h-1 bg-gradient-to-r from-amber-700 to-green-800 transform -translate-y-1/2" />
        
        <div className="flex justify-between items-start mb-3">
          <h3 
            className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-br from-amber-900 via-amber-800 to-green-900 pr-2"
            style={{
              textShadow: '2px 2px 4px rgba(120, 53, 15, 0.1), -1px -1px 2px rgba(255, 255, 255, 0.8)',
              letterSpacing: '0.02em'
            }}
          >
            {item.name}
          </h3>
          <div className="flex flex-col items-end">
            <span 
              className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-br from-green-800 to-green-950"
              style={{
                textShadow: '2px 2px 4px rgba(21, 128, 61, 0.2), -1px -1px 2px rgba(255, 255, 255, 0.6)'
              }}
            >
              {/* CHANGED HERE: $ to ₹ */}
              ₹{item.price}
            </span>
          </div>
        </div>

        {/* Category badge */}
        <div className="mb-4">
          <span 
            className="inline-block px-4 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full
                       bg-gradient-to-r from-amber-100 to-green-50 
                       text-amber-900 border border-amber-200/50
                       shadow-inner"
          >
            {item.category}
          </span>
        </div>

        {/* Ingredients */}
        <div className="relative">
          <p className="text-sm text-gray-700 leading-relaxed italic font-medium">
            {item.ingredients.join(' • ')}
          </p>
        </div>

        {/* Decorative corner element */}
        <div className="absolute bottom-0 right-0 w-24 h-24 opacity-5">
          <svg viewBox="0 0 100 100" fill="currentColor" className="text-amber-900">
            <circle cx="50" cy="50" r="40" />
            <circle cx="30" cy="70" r="25" />
            <circle cx="70" cy="70" r="25" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default MenuCard;