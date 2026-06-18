import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { backendUrl, useAppContext } from '../context/AppContext';

const AddCar = () => {
  const { token } = useAppContext(); 
  
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    year: '2025',
    pricePerDay: '100',
    category: 'Sedan',
    transmission: 'Automatic',
    fuel_type: 'Petrol',
    seating_capacity: '5',
    location: '',
    description: ''
  });


  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Tracks file selection changes and builds a temporary preview url if desired
  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImage(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image) {
      return toast.error("Please upload an image file for your vehicle");
    }

    setLoading(true);

    try {
      const dataPayload = new FormData();
      
      dataPayload.append('image', image);
      dataPayload.append('carData', JSON.stringify(formData));

      const response = await axios.post(`${backendUrl}/api/owner/add-car`, dataPayload, {
        headers: {
          authorization: token
        }
      });
       console.log(response)
      if (response.data.success) {
        toast.success(response.data.message || 'Car added successfully!');
        
        // Reset inputs on clean execution
        setFormData({
          brand: '',
          model: '',
          year: '2025',
          pricePerDay: '100',
          category: 'Sedan',
          transmission: 'Automatic',
          fuel_type: 'Petrol',
          seating_capacity: '5',
          location: '',
          description: ''
        });
        setImage(null);
      } else {
        toast.error(response.data.message || 'Failed to submit vehicle configuration.');
      }
    } catch (error) {
      console.error("Listing Error:", error);
      toast.error(error.response?.data?.message || 'Server error uploading car specifications');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-white sm:px-10 text-left font-sans antialiased">
      <div className="max-w-3xl">
        
        {/* PAGE HEADER SECTIONS */}
        <div className="mb-8">
          <h1 className="text-xl font-bold text-gray-900 tracking-tight mb-1">Add New Car</h1>
          <p className="text-xs text-gray-400 max-w-xl leading-relaxed">
            Fill in details to list a new car for booking, including pricing, availability, and car specifications.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* UPLOAD PICTURE PLACEHOLDER BLOCK */}
          <div className="flex items-center gap-4 mb-4">
            <label className="w-24 h-16 flex flex-col items-center justify-center bg-gray-50 hover:bg-gray-100 border border-gray-200 border-dashed rounded-xl cursor-pointer transition-all shrink-0 relative overflow-hidden">
              {image ? (
                // Displays a dynamic local thumbnail view when an image is successfully loaded
                <img 
                  src={URL.createObjectURL(image)} 
                  alt="Preview" 
                  className="w-full h-full object-cover"
                />
              ) : (
                <>
                  <svg className="w-5 h-5 text-gray-400 mb-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a1 1 0 011.414 0L16 16m-2-2l1.586-1.586a1 1 0 011.414 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Upload</span>
                </>
              )}
              <input 
                type="file" 
                className="hidden" 
                accept="image/*" 
                onChange={handleFileChange}
              />
            </label>
            <span className="text-xs text-gray-400 font-medium">
              {image ? image.name : "Upload a picture of your car"}
            </span>
          </div>

          {/* ROW 1: BRAND & MODEL */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-gray-700 uppercase tracking-wide">Brand</label>
              <input 
                type="text"
                name="brand"
                required
                value={formData.brand}
                onChange={handleChange}
                placeholder="e.g. BMW, Mercedes, Audi..."
                className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-medium text-gray-800 placeholder-gray-300 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-gray-700 uppercase tracking-wide">Model</label>
              <input 
                type="text"
                name="model"
                required
                value={formData.model}
                onChange={handleChange}
                placeholder="e.g. X5, E-Class, M4..."
                className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-medium text-gray-800 placeholder-gray-300 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
          </div>

          {/* ROW 2: YEAR, PRICE, CATEGORY */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-gray-700 uppercase tracking-wide">Year</label>
              <input 
                type="text"
                name="year"
                required
                value={formData.year}
                onChange={handleChange}
                placeholder="2025"
                className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-medium text-gray-800 placeholder-gray-300 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-gray-700 uppercase tracking-wide">Daily Price ($)</label>
              <input 
                type="number"
                name="pricePerDay"
                required
                value={formData.pricePerDay}
                onChange={handleChange}
                placeholder="100"
                className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-medium text-gray-800 placeholder-gray-300 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-gray-700 uppercase tracking-wide">Category</label>
              <input 
                type="text"
                name="category"
                required
                value={formData.category}
                onChange={handleChange}
                placeholder="Sedan"
                className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-medium text-gray-800 placeholder-gray-300 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
          </div>

          {/* ROW 3: TRANSMISSION, FUEL, SEATING */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-gray-700 uppercase tracking-wide">Transmission</label>
              <input 
                type="text"
                name="transmission"
                required
                value={formData.transmission}
                onChange={handleChange}
                placeholder="Automatic"
                className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-medium text-gray-800 placeholder-gray-300 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-gray-700 uppercase tracking-wide">Fuel Type</label>
              <input 
                type="text"
                name="fuel_type"
                required
                value={formData.fuel_type}
                onChange={handleChange}
                placeholder="Petrol"
                className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-medium text-gray-800 placeholder-gray-300 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold text-gray-700 uppercase tracking-wide">Seating Capacity</label>
              <input 
                type="number"
                name="seating_capacity"
                required
                value={formData.seating_capacity}
                onChange={handleChange}
                placeholder="2"
                className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-medium text-gray-800 placeholder-gray-300 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
          </div>

          {/* ROW 4: LOCATION */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold text-gray-700 uppercase tracking-wide">Location</label>
            <input 
              type="text"
              name="location"
              required
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g. San Francisco, CA"
              className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-medium text-gray-800 placeholder-gray-300 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          {/* ROW 5: DESCRIPTION */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold text-gray-700 uppercase tracking-wide">Description</label>
            <textarea 
              name="description"
              rows="4"
              required
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your car, its condition, and any notable details..."
              className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-medium text-gray-800 placeholder-gray-300 focus:outline-none focus:border-blue-500 transition-colors resize-none"
            />
          </div>

          {/* ACTION BUTTON BLOCK */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-blue-700 disabled:bg-gray-400 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-sm transition-all uppercase tracking-wider"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Listing Car...
                </>
              ) : (
                <>
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                  </svg>
                  List Your Car
                </>
              )}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default AddCar;