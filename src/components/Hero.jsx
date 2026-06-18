import React, { useState } from 'react';
import { assets, cityList } from '../assets/assets';

const Hero = () => {
  const [selectedCity, setSelectedCity] = useState(cityList[1]); // Defaults to Los Angeles

  return (
    <section className="relative w-full min-h-[80vh] bg-gradient-to-b from-[#F0F6FC] to-[#FFFFFF] pt-12 pb-6 px-4 sm:px-6 lg:px-8 flex flex-col justify-between">
      
      <div className="max-w-5xl mx-auto w-full text-center z-10">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 tracking-tight mb-8">
          Luxury Cars on Rent
        </h1>

        {/* Filter Widget Bar Container */}
        <div className="inline-flex flex-col md:flex-row items-stretch md:items-center bg-white rounded-2xl md:rounded-full shadow-lg border border-gray-100 p-3 md:p-2 w-full max-w-4xl mx-auto divide-y md:divide-y-0 md:divide-x divide-gray-100 gap-3 md:gap-0">
          
          {/* Pickup Location Select Area */}
          <div className="flex-1 px-5 py-2 text-left">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              <span>Pickup Location</span>
            </div>
            <div className="flex items-center gap-2 mt-1.5">
              <img src={assets.location_icon_colored} alt="Location" className="w-4 h-4 object-contain" />
              <select 
                value={selectedCity} 
                onChange={(e) => setSelectedCity(e.target.value)}
                className="text-sm font-medium text-gray-800 bg-transparent focus:outline-none cursor-pointer w-full"
              >
                {cityList.map((city, idx) => (
                  <option key={idx} value={city}>{city}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Pickup Date Selection Component */}
          <div className="flex-1 px-5 py-2 text-left">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              <span>Pick-up Date</span>
            </div>
            <div className="flex items-center gap-2 mt-1.5">
              <img src={assets.calendar_icon_colored} alt="Calendar" className="w-4 h-4 object-contain" />
              <input type="date" defaultValue="28-Mar-2026" className="text-sm font-medium text-gray-800 bg-transparent focus:outline-none w-full" />
            </div>
          </div>

          {/* Return Date Selection Component */}
          <div className="flex-1 px-5 py-2 text-left">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              <span>Return Date</span>
            </div>
            <div className="flex items-center gap-2 mt-1.5">
              <img src={assets.calendar_icon_colored} alt="Calendar" className="w-4 h-4 object-contain" />
              <input type="date" defaultValue="30-Mar-2026" className="text-sm font-medium text-gray-800 bg-transparent focus:outline-none w-full" />
            </div>
          </div>

          
          <div className="p-1 md:pl-3 shrink-0">
            <button className="w-full md:w-auto bg-[#2563EB] hover:bg-blue-700 text-white font-medium text-sm px-8 py-3.5 rounded-xl md:rounded-full flex items-center justify-center gap-2 transition-colors">
              <img src={assets.search_icon} alt="Search" className="w-4 h-4 invert brightness-200" />
              <span>Search</span>
            </button>
          </div>

        </div>
      </div>

      <div className="w-full max-w-4xl mx-auto mt-10 relative flex justify-center items-end">
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[80%] h-5 bg-black/10 blur-xl rounded-full pointer-events-none"></div>
        <img 
          src={assets.main_car} 
          alt="Main Premium Vehicle Display" 
          className="w-full max-w-[640px] h-auto object-contain relative z-10"
        />
      </div>

    </section>
  );
};

export default Hero;