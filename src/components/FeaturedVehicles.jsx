import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { assets } from '../assets/assets';
import { backendUrl } from '../context/AppContext';

const FeaturedVehicles = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorOccurred, setErrorOccurred] = useState(false); // Track if API call crashed

  useEffect(() => {
    const fetchLatestVehicles = async () => {
      try {
        setLoading(true);
        setErrorOccurred(false);
        
        const response = await axios.get(`${backendUrl}/api/car/list`);

        if (response.data && response.data.success) {
          // Safeguard: Extract array regardless of whether backend returns {cars: []} or just []
          const carData = response.data.cars || response.data.data || (Array.isArray(response.data) ? response.data : []);
          setCars(carData);
        } else {
          console.error("Data listing error:", response.data?.message);
          setErrorOccurred(true);
        }
      } catch (error) {
        console.error("Failed to gather platform showroom metrics:", error);
        toast.error("Unable to stream live vehicle listings.");
        setErrorOccurred(true);
      } finally {
        setLoading(false);
      }
    };

    fetchLatestVehicles();
  }, []);

  return (
    <section className="py-16 px-4 max-w-7xl mx-auto bg-white">
      {/* HEADER SECTION */}
      <div className="text-center mb-12">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">Featured Vehicles</h2>
        <p className="text-gray-400 max-w-xl mx-auto text-xs sm:text-sm">
          Explore our selection of premium vehicles available for your next adventure.
        </p>
      </div>

      {/* CORE CONTENT LAYOUT ENGINE */}
      {loading ? (
        <div className="w-full py-20 flex flex-col items-center justify-center text-xs text-gray-400 gap-2">
          <svg className="animate-spin h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <span className="font-medium tracking-wide">Syncing premium fleet listings...</span>
        </div>
      ) : errorOccurred ? (
        /* Explicit Connection Error State Layout */
        <div className="w-full py-16 text-center border border-red-100 rounded-2xl bg-red-50/30">
          <p className="text-xs text-red-500 font-semibold mb-2">Backend Connection Failed</p>
          <p className="text-xs text-gray-400 max-w-xs mx-auto">Please check if your backend server is running and your network configuration string is accurate.</p>
        </div>
      ) : cars.length === 0 ? (
        /* Real Empty Inventory View */
        <div className="w-full py-16 text-center text-xs text-gray-400 font-medium border border-dashed border-gray-100 rounded-2xl">
          No premium vehicles are available on the showroom floor right now.
        </div>
      ) : (
        /* Dynamic Fleet Cards Showcase */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {cars.slice(0, 3).map((car) => (
            <Link 
              key={car._id} 
              to={`/car/${car._id}`} 
              className="block bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-gray-200/80 transition-all duration-300 overflow-hidden group cursor-pointer"
            >
              {/* Media Container Layer */}
              <div className="relative aspect-[16/10] bg-gray-50 overflow-hidden">
                {car.isAvaliable !== false && (
                  <span className="absolute top-4 left-4 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm z-10">
                    Available Now
                  </span>
                )}
                <span className="absolute bottom-4 right-4 bg-gray-950/80 backdrop-blur-xs text-white text-xs font-bold px-3 py-1.5 rounded-lg z-10 tracking-wide">
                  ${car.pricePerDay || car.dailyPrice}/day
                </span>
                {car.image ? (
                  <img 
                    src={car.image} 
                    alt={`${car.brand} ${car.model}`}
                    className="w-full h-full object-cover transform group-hover:scale-103 transition-transform duration-500 ease-out" 
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gray-50 text-gray-300">
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                )}
              </div>

              {/* Specs Fields */}
              <div className="p-6 text-left">
                <h3 className="text-base font-bold text-gray-900 tracking-tight group-hover:text-blue-600 transition-colors">
                  {car.brand} {car.model}
                </h3>
                <p className="text-[11px] text-gray-400 font-semibold mb-5 uppercase tracking-wider">
                  {car.category} &bull; {car.year}
                </p>
                
                <div className="grid grid-cols-2 gap-y-4 text-xs text-gray-500 font-medium border-t border-gray-50 pt-4">
                  <div className="flex items-center gap-2.5">
                    <img src={assets.users_icon} alt="Seats" className="w-4 h-4 object-contain opacity-40" />
                    <span>{car.seating_capacity || car.seatingCapacity || 4} Seats</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <img src={assets.fuel_icon} alt="Fuel" className="w-4 h-4 object-contain opacity-40" />
                    <span className="capitalize">{car.fuelType || car.fuel_type}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <img src={assets.car_icon} alt="Transmission" className="w-4 h-4 object-contain opacity-40" />
                    <span className="capitalize">{car.transmission}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <img src={assets.location_icon} alt="Location" className="w-4 h-4 object-contain opacity-40" />
                    <span className="truncate max-w-[120px]" title={car.location}>{car.location || "Global"}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* FOOTER NAVIGATION SEGMENT */}
      <div className="text-center">
        <Link 
          to="/cars" 
          className="inline-flex items-center gap-2 border border-gray-200 text-gray-700 font-bold text-xs px-6 py-3 rounded-xl hover:bg-gray-50 transition-colors shadow-2xs active:scale-98"
        >
          <span>Explore all cars</span>
          <img src={assets.arrow_icon} alt="Arrow" className="w-3 h-3 object-contain opacity-70" />
        </Link>
      </div>
    </section>
  );
};

export default FeaturedVehicles;
