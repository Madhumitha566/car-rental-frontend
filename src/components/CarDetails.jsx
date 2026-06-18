import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Users, 
  Gauge, 
  Calendar, 
  Check, 
  Search, 
  Briefcase,
  Loader2
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function CarDetails() {
  // 1. Core Routing & Context Hooks
  const { id } = useParams(); 
  const navigate = useNavigate();
  const { backendUrl } = useAppContext();
  
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Form State Values matching backend route parameters exactly
  const [pickupDate, setPickupDate] = useState('');
  const [returnDate, setReturnDate] = useState(''); // Corrected from dropoffDate
  const [totalDays, setTotalDays] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const [bookingStatus, setBookingStatus] = useState({ success: null, message: '' });

  // 2. Fetch Active Car Details From Backend
  useEffect(() => {
    const fetchCarDetails = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${backendUrl}/api/car/single/${id}`);
        const data = await response.json();

        if (data.success && data.car) {
          setCar(data.car);
        } else {
          setError(data.message || 'Could not locate vehicle details.');
        }
      } catch (err) {
        setError('Network connectivity error. Please refresh and retry.');
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchCarDetails();
  }, [id, backendUrl]);

  // 3. Real-time Total Pricing Calculator matching backend logic
  useEffect(() => {
    if (pickupDate && returnDate && car?.pricePerDay) {
      const picked = new Date(pickupDate);
      const returned = new Date(returnDate);
      
      if (returned > picked) {
        const diffTime = Math.abs(returned - picked);
        const days = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        setTotalDays(days);
        setTotalPrice(days * car.pricePerDay);
      } else {
        setTotalDays(0);
        setTotalPrice(0);
      }
    } else {
      setTotalDays(0);
      setTotalPrice(0);
    }
  }, [pickupDate, returnDate, car]);

  // 4. Handle Booking Submission Event
  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    if (!pickupDate || !returnDate) {
      setBookingStatus({ success: false, message: 'Please provide both booking dates.' });
      return;
    }

    if (totalDays <= 0) {
      setBookingStatus({ success: false, message: 'Return date must be after the pickup date.' });
      return;
    }

    try {
      setBookingStatus({ success: null, message: 'Processing your booking...' });
      
      const response = await fetch(`${backendUrl}/api/booking/create`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}` // Matches protect middleware requirements
        },
        body: JSON.stringify({
          car: id, // Matches backend expectation: const { car, pickupDate, returnDate } = req.body
          pickupDate,
          returnDate
        })
      });
      const data = await response.json();
      
      if (data.success) {
        setBookingStatus({ success: true, message: 'Your booking has been created successfully!' });
        // Redirect user to their booking dashboard history panel after delay
        setTimeout(() => navigate('/my-bookings'), 2000);
      } else {
        setBookingStatus({ success: false, message: data.message || 'Booking submission failed.' });
      }
    } catch (err) {
      setBookingStatus({ success: false, message: 'Server communication failed.' });
    }
  };

  // 5. Global Feedback Views (Loading & Error States)
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-10 w-10 animate-spin text-blue-600" />
          <p className="text-sm font-medium text-slate-500">Querying database registers...</p>
        </div>
      </div>
    );
  }

  if (error || !car) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white px-6 text-center">
        <div className="max-w-md space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">Vehicle Profile Unavailable</h2>
          <p className="text-sm text-slate-500">{error || 'The requested car registration details are invalid.'}</p>
          <button 
            onClick={() => navigate(-1)} 
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition"
          >
            <ArrowLeft className="h-4 w-4" /> Go Back
          </button>
        </div>
      </div>
    );
  }

  const iconMap = { Users, Gauge, Briefcase, Calendar };

  return (
    <div className="min-h-screen bg-white text-slate-800 antialiased font-sans">
      <main className="mx-auto max-w-7xl px-6 py-8">
        
        {/* Back Link */}
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800 mb-6 transition"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to list</span>
        </button>

        {/* Two-Column Grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          
          {/* Left Side: Media and Dynamic Info Details */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Image Frame */}
            <div className="rounded-lg bg-gray-500 p-1 shadow-md">
              <div className="overflow-hidden rounded-xl bg-white">
                <img 
                  src={car.image || "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80"} 
                  alt={car.name} 
                  className="h-[300px] sm:h-[420px] w-full object-cover"
                />
              </div>
            </div>

            {/* Title Block */}
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl uppercase">
                {car.name}
              </h1>
              <p className="mt-1 text-sm font-medium text-slate-400">
                {car.type || 'Premium Fleet Vehicle'}
              </p>
            </div>

            {/* Specs Grid */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {(car.specs || [
                { value: car.seating_capacity || "5 Seats", icon: "Users" },
                { value: car.transmission || "Automatic", icon: "Gauge" },
                { value: car.fuel_type || "Hybrid", icon: "Briefcase" },
                { value: car.year || "2025 Model", icon: "Calendar" }
              ]).map((spec, index) => {
                const SpecificIcon = iconMap[spec.icon] || Gauge;
                return (
                  <div 
                    key={index} 
                    className="flex flex-col items-center justify-center rounded-xl bg-slate-50 py-5 text-center border border-slate-100"
                  >
                    <SpecificIcon className="h-5 w-5 text-slate-500 mb-2" />
                    <span className="text-sm font-medium text-slate-700">{spec.value}</span>
                  </div>
                );
              })}
            </div>

            {/* Narrative Description Section */}
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-slate-900">Description</h3>
              <p className="text-sm leading-relaxed text-slate-500 whitespace-pre-line">
                {car.description || 'No summary details recorded for this entry.'}
              </p>
            </div>

            {/* Features List Section */}
            {car.features && car.features.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-slate-900">Features</h3>
                <div className="grid grid-cols-1 gap-y-3 gap-x-6 sm:grid-cols-2">
                  {car.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-sm text-slate-600">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                        <Check className="h-3 w-3 stroke-[3]" />
                      </span>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Side: Sticky Sidebar Booking Widget */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 rounded-2xl border border-slate-100 bg-white p-6 shadow-xl shadow-slate-100/70">
              
              {/* Form Pricing Header */}
              <div className="flex items-baseline justify-between mb-6">
                <span className="text-2xl font-bold text-slate-900">
                  ${car.pricePerDay}
                  <span className="text-sm font-normal text-slate-400"> / day</span>
                </span>
              </div>

              {/* Booking Input Fields Form Container */}
              <form onSubmit={handleBookingSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                    Pick up date
                  </label>
                  <input 
                    type="date" 
                    required
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 outline-hidden focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                    Return date
                  </label>
                  <input 
                    type="date" 
                    required
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 outline-hidden focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition"
                  />
                </div>

                {/* Real-time Dynamic Invoice Breakdown Display Box */}
                {totalDays > 0 && (
                  <div className="rounded-xl bg-slate-50 p-4 space-y-2 text-sm border border-dashed border-slate-200 animation-fadeIn">
                    <div className="flex justify-between text-slate-600">
                      <span>Duration:</span>
                      <span className="font-semibold text-slate-900">{totalDays} days</span>
                    </div>
                    <div className="flex justify-between text-slate-900 font-bold text-base pt-2 border-t border-slate-200">
                      <span>Total Price:</span>
                      <span className="text-blue-600">${totalPrice}</span>
                    </div>
                  </div>
                )}

                {/* Primary Action Button */}
                <button 
                  type="submit"
                  className="w-full mt-2 rounded-xl bg-blue-600 py-3.5 text-center text-sm font-semibold text-white shadow-md shadow-blue-600/10 hover:bg-blue-700 active:bg-blue-800 transition"
                >
                  Book Now
                </button>

                {/* Action Status Panels */}
                {bookingStatus.message && (
                  <div className={`mt-3 p-3 rounded-xl text-xs font-medium border text-center ${
                    bookingStatus.success 
                      ? 'bg-emerald-50 border-emerald-100 text-emerald-800' 
                      : 'bg-rose-50 border-rose-100 text-rose-800'
                  }`}>
                    {bookingStatus.message}
                  </div>
                )}
                
                <p className="text-center text-xs text-slate-400 mt-3">
                  Free cancellation up to 48 hours
                </p>
              </form>

            </div>
          </div>

        </div>
      </main>
    </div>
  );
}