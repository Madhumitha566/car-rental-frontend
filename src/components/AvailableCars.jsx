import React, { useState } from 'react';
import { assets, dummyCarData } from '../assets/assets';

const AvailableCars = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  // Filter types based on category
  const categories = ['All', 'SUV', 'Sedan', 'Luxury', 'Sports'];

  return (
    <div className="w-full min-h-screen  bg-white">
      
      {/* HEADER HERO CONTAINER: Designed exactly like image_3748ea.png */}
      <div className="w-full bg-[#EFF5FA] py-14 px-4 sm:px-6 lg:px-8 text-center border-b border-gray-100">
        <div className="max-w-3xl mx-auto flex flex-col items-center">
          
          {/* Main Headline Title */}
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight mb-2">
            Available Cars
          </h1>
          
          {/* Descriptive Subtitle Copy */}
          <p className="text-xs sm:text-sm text-gray-400 max-w-md mb-6 font-medium">
            Browse our selection of premium vehicles available for your next adventure.
          </p>

          {/* Interactive Pill-Shaped Search Input Component */}
          <div className="w-full max-w-xl relative bg-white rounded-full shadow-sm border border-gray-200/60 p-1 flex items-center transition-all focus-within:shadow-md focus-within:border-blue-400">
            
            {/* Search Icon (Left Anchored) */}
            <div className="pl-4 pr-2 flex items-center justify-center shrink-0">
              <img 
                src={assets.search_icon} 
                alt="Search" 
                className="w-3.5 h-3.5 object-contain opacity-40"
              />
            </div>

            {/* Input Element */}
            <input
              type="text"
              placeholder="Search by make, model, or features"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs text-gray-700 bg-transparent py-2.5 focus:outline-none placeholder-gray-400/80 font-medium"
            />

            {/* Filter Icon (Right Anchored) */}
            <div className="pr-4 pl-2 flex items-center justify-center shrink-0 border-l border-gray-100 cursor-pointer hover:opacity-70 transition-opacity">
              <img 
                src={assets.filter_icon || assets.menu_icon} 
                alt="Filter Option" 
                className="w-3.5 h-3.5 object-contain opacity-40"
              />
            </div>

          </div>

        </div>
      </div>

      {/* FILTER & COLLECTION CONTENT GRID LAYER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Sub-Category Quick Filter Pills */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setActiveFilter(cat)}
              className={`text-xs font-semibold px-4 py-2 rounded-full transition-all whitespace-nowrap border ${
                activeFilter === cat
                  ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                  : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {dummyCarData && dummyCarData.length > 0 ? (
            dummyCarData
              .filter((car) => {
                const queryMatch = `${car.brand} ${car.model}`.toLowerCase().includes(searchQuery.toLowerCase());
                const categoryMatch = activeFilter === 'All' || car.category === activeFilter;
                return queryMatch && categoryMatch;
              })
              .map((car) => (
                <div key={car._id} className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden group">
                  
                  {/* Corrected Full-Bleed Image Frame Panel */}
                  <div className="relative aspect-[16/10] bg-gray-50 overflow-hidden">
                    {car.isAvaliable && (
                      <span className="absolute top-4 left-4 bg-[#2563EB] text-white text-[10px] font-bold px-2.5 py-1.5 rounded-full shadow-sm z-10">
                        Available Now
                      </span>
                    )}
                    <span className="absolute bottom-4 right-4 bg-black/80 backdrop-blur-sm text-white text-xs font-semibold px-2.5 py-1.5 rounded-lg z-10 tracking-wide">
                      ${car.pricePerDay}/day
                    </span>
                    <img 
                      src={car.image} 
                      alt={`${car.brand} ${car.model}`}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 ease-out" 
                    />
                  </div>

                  {/* Core Descriptive Info Structural Frame */}
                  <div className="p-6 text-left">
                    <h3 className="text-base font-bold text-gray-900 tracking-tight">{car.brand} {car.model}</h3>
                    <p className="text-xs text-gray-400 font-semibold mb-5">{car.category} • {car.year}</p>
                    
                    <div className="grid grid-cols-2 gap-y-4 text-xs text-gray-500 font-medium">
                      <div className="flex items-center gap-2.5">
                        <img src={assets.users_icon} alt="Seats" className="w-4 h-4 object-contain opacity-50" />
                        <span>{car.seating_capacity} Seats</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <img src={assets.fuel_icon} alt="Fuel" className="w-4 h-4 object-contain opacity-50" />
                        <span>{car.fuel_type}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <img src={assets.car_icon} alt="Transmission" className="w-4 h-4 object-contain opacity-50" />
                        <span>{car.transmission}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <img src={assets.location_icon} alt="Location" className="w-4 h-4 object-contain opacity-50" />
                        <span>{car.location}</span>
                      </div>
                    </div>
                  </div>

                </div>
              ))
          ) : (
            <div className="col-span-full text-center py-16 text-gray-400 text-sm font-medium">
              No matching listings found. Clear filters or modify your search text.
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default AvailableCars
