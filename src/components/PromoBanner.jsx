import React from 'react';
import { assets } from '../assets/assets';

const PromoBanner = () => {
  return (
    <section className="px-4 max-w-7xl mx-auto my-12">
      
      <div className="bg-gradient-to-r from-[#2563EB] to-[#4F46E5] rounded-3xl p-8 md:p-12 md:py-14 flex flex-col md:flex-row items-center justify-between relative min-h-[280px] md:overflow-visible overflow-hidden">
        
      
        <div className="max-w-md lg:max-w-xl text-white text-center md:text-left z-10 mb-8 md:mb-0">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 tracking-tight">
            Do You Own a Luxury Car?
          </h2>
          <p className="text-blue-100 text-sm leading-relaxed mb-6 opacity-90">
            Monetize your vehicle effortlessly by listing it on CarRental. We take care of insurance, driver verification, and secure payments — so you can earn passive income, stress-free.
          </p>
          <button className="bg-white text-[#2563EB] font-semibold text-xs px-6 py-3.5 rounded-xl hover:bg-blue-50 transition-all active:scale-[0.98] shadow-md">
            List your car
          </button>
        </div>

        
        <div className="relative w-full md:w-1/2 h-48 md:h-auto flex justify-center md:justify-end items-end">
          
          <div className="absolute bottom-[-14px] md:bottom-[-24px] right-4 md:right-0 w-[90%] md:w-[105%] h-6 bg-black/25 blur-xl rounded-full z-0 pointer-events-none"></div>
          
          <img 
            src={assets.banner_car_image} 
            alt="Promo Vehicle Asset Display" 
           
            className="w-full max-w-[200px] md:max-w-none md:w-[50%] lg:w-[75%] h-auto object-contain md:absolute md:-bottom-6 lg:-bottom-8 md:-right-4 lg:-right-8 z-10 select-none pointer-events-none transform transition-transform duration-500 hover:scale-[1.02]"
          />
        </div>

      </div>
    </section>
  );
};

export default PromoBanner;