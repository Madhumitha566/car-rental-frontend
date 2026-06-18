import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { backendUrl, useAppContext } from '../context/AppContext';

const tableIcons = {
  editPen: (
    <svg className="w-4 h-4 text-gray-500 hover:text-blue-600 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
    </svg>
  ),
  trashCan: (
    <svg className="w-4 h-4 text-gray-500 hover:text-red-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-4v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
  )
};

const ManageCar = () => {
  const { token } = useAppContext();
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOwnerCars = async () => {
    if (!token) return;
    try {
      setLoading(true);
      const response = await axios.get(`${backendUrl}/api/owner/cars`, {
        headers: { authorization: token }
      });

      if (response.data.success) {
        setCars(response.data.cars);
      } else {
        toast.error(response.data.message || "Failed to load vehicle listings.");
      }
    } catch (error) {
      console.error("Fetch inventory error:", error);
      toast.error(error.response?.data?.message || "Server connectivity issue.");
    } finally {
      setLoading(false);
    }
  };

  const handleToggleAvailability = async (carId) => {
    try {
      const response = await axios.post(
        `${backendUrl}/api/owner/toggle-car`, 
        { carId }, 
        { headers: { authorization: token } }
      );

      if (response.data.success) {
        toast.success(response.data.message || "Availability status changed!");
        setCars(prevCars => 
          prevCars.map(car => 
            car._id === carId ? { ...car, isAvaliable: !car.isAvaliable } : car
          )
        );
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error("Toggle error:", error);
      toast.error(error.response?.data?.message || "Failed to toggle status");
    }
  };

  const handleDeleteCar = async (carId) => {
    if (!window.confirm("Are you sure you want to remove this car from your listings?")) return;

    try {
      const response = await axios.post(
        `${backendUrl}/api/owner/delete-car`, 
        { carId }, 
        { headers: { authorization: token } }
      );

      if (response.data.message === "car Removed" || response.data.success) {
        toast.success("Car removed successfully!");
        setCars(prevCars => prevCars.filter(car => car._id !== carId));
      } else {
        toast.error(response.data.message || "Failed to remove car.");
      }
    } catch (error) {
      console.error("Delete car error:", error);
      toast.error(error.response?.data?.message || "Failed to execute deletion pipeline");
    }
  };

  useEffect(() => {
    fetchOwnerCars();
  }, [token]);

  return (
    <div className="w-full text-left bg-white min-h-screen px-4 sm:px-8 py-6">
      {/* PAGE HEADER SECTION */}
      <div className="mb-8">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight mb-1.5">Manage Cars</h1>
        <p className="text-xs text-gray-400 max-w-xl leading-relaxed">
          View all listed cars, update their details, or remove them from the booking platform.
        </p>
      </div>

      {loading ? (
        <div className="w-full py-20 flex flex-col items-center justify-center text-xs text-gray-400 gap-2">
          <svg className="animate-spin h-5 w-5 text-blue-500" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <span>Retrieving live fleet metadata...</span>
        </div>
      ) : cars.length === 0 ? (
        <div className="w-full py-20 text-center text-xs text-gray-400 font-medium border border-dashed border-gray-200 rounded-xl">
          No vehicles listed under this profile yet.
        </div>
      ) : (
        <>
          {/* 📱 MOBILE CARD VIEW: Visible only on screens smaller than md (768px) */}
          <div className="grid grid-cols-1 gap-4 md:hidden">
            {cars.map((car) => (
              <div key={car._id} className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-16 h-12 rounded-lg bg-gray-50 border border-gray-200/50 shrink-0 overflow-hidden flex items-center justify-center">
                    {car.image ? (
                      <img src={car.image} alt={car.brand} className="w-full h-full object-cover" />
                    ) : (
                      <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-gray-900 truncate">{car.brand} {car.model}</h4>
                    <p className="text-[10px] text-gray-400 font-medium mt-0.5 truncate">
                      {car.seating_capacity || car.seatingCapacity} seats • {car.transmission}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-gray-50 pt-3">
                  <div>
                    <span className="text-[10px] text-gray-400 block font-normal uppercase tracking-wider">Daily Rate</span>
                    <span className="text-xs font-bold text-gray-900">${car.pricePerDay || car.dailyPrice}/day</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 block font-normal uppercase tracking-wider text-right mb-1">Status</span>
                    <button
                      type="button"
                      onClick={() => handleToggleAvailability(car._id)}
                      className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border tracking-wide transition-all ${
                        car.isAvaliable !== false 
                          ? 'bg-emerald-50 text-emerald-600 border-emerald-100/60' 
                          : 'bg-rose-50 text-rose-500 border-rose-100/60'
                      }`}
                    >
                      {car.isAvaliable !== false ? 'Available' : 'Not Available'}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 border-t border-gray-50 pt-2.5">
                  <button 
                    type="button" 
                    className="flex items-center gap-1.5 text-[11px] font-medium text-gray-600 bg-gray-50 hover:bg-gray-100 px-3 py-1.5 rounded-lg transition-all"
                  >
                    {tableIcons.editPen} <span>Edit</span>
                  </button>
                  <button 
                    type="button" 
                    onClick={() => handleDeleteCar(car._id)}
                    className="flex items-center gap-1.5 text-[11px] font-medium text-red-500 bg-rose-50/50 hover:bg-rose-50 px-3 py-1.5 rounded-lg transition-all"
                  >
                    {tableIcons.trashCan} <span>Remove</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="hidden md:block w-full bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-100 text-gray-400 text-[11px] font-bold uppercase tracking-wider bg-gray-50/40">
                  <th className="py-3 px-6 w-2/5">Car</th>
                  <th className="py-3 px-6">Category</th>
                  <th className="py-3 px-6">Price</th>
                  <th className="py-3 px-6">Status</th>
                  <th className="py-3 px-6 text-center w-28">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-xs font-medium text-gray-700">
                {cars.map((car) => (
                  <tr key={car._id} className="hover:bg-gray-50/30 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-14 h-10 rounded-lg bg-gray-50 border border-gray-200/50 shrink-0 overflow-hidden flex items-center justify-center">
                          {car.image ? (
                            <img src={car.image} alt={car.brand} className="w-full h-full object-cover" />
                          ) : (
                            <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                          )}
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900 leading-tight mb-0.5">{car.brand} {car.model}</h4>
                          <span className="text-[10px] text-gray-400 font-medium tracking-wide">
                            {car.seating_capacity || car.seatingCapacity} seats • {car.transmission} • {car.fuelType}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-gray-500 font-normal">{car.category}</td>
                    <td className="py-4 px-6 text-gray-900 font-bold">${car.pricePerDay || car.dailyPrice}/day</td>
                    <td className="py-4 px-6">
                      <button
                        type="button"
                        onClick={() => handleToggleAvailability(car._id)}
                        className={`inline-block text-[10px] font-bold px-2.5 py-0.5 rounded-full border tracking-wide cursor-pointer select-none transition-all duration-150 active:scale-95 hover:brightness-95 ${
                          car.isAvaliable !== false 
                            ? 'bg-emerald-50 text-emerald-600 border-emerald-100/60' 
                            : 'bg-rose-50 text-rose-500 border-rose-100/60'
                        }`}
                      >
                        {car.isAvaliable !== false ? 'Available' : 'Not Available'}
                      </button>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center justify-center gap-4">
                        <button type="button" className="p-1 hover:bg-gray-100/70 rounded-md transition-all active:scale-95" title="Edit Vehicle Specs">
                          {tableIcons.editPen}
                        </button>
                        <button 
                          type="button" 
                          onClick={() => handleDeleteCar(car._id)}
                          className="p-1 hover:bg-red-50 rounded-md transition-all active:scale-95 text-gray-500 hover:text-red-500" 
                          title="Remove From Inventory"
                        >
                          {tableIcons.trashCan}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};

export default ManageCar;