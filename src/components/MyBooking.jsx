import React, { useState, useEffect } from 'react';
import { Calendar, Car, Clock, Loader2 } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function MyBooking() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const { backendUrl } = useAppContext();

  useEffect(() => {
    const fetchUserBookings = async () => {
      try {
        setLoading(true);
        const res = await fetch(`${backendUrl}/api/booking/user`, {
          headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        });
        const data = await res.json();
        if (data.success) {
          setBookings(data.booking);
        }
      } catch (err) {
        console.error("Booking trace sync failed:", err);
      } finally {
        setLoading(false);
      }
    };
    
    if (backendUrl) fetchUserBookings();
  }, [backendUrl]);

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case 'confirmed': 
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'rejected': 
        return 'bg-rose-50 text-rose-700 border-rose-200';
      default: 
        return 'bg-amber-50 text-amber-700 border-amber-200';
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <Loader2 className="animate-spin text-blue-600 h-8 w-8" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-black text-slate-900 mb-6">Your Rental Expeditions</h1>
        
        {bookings.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-400 shadow-xs">
            <Car className="mx-auto h-12 w-12 text-slate-300 mb-3" />
            <p className="text-sm font-medium">No active rental bookings found on record accounts.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((b) => (
              <div key={b._id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4 transition hover:border-slate-300">
                <div className="flex items-start gap-4">
                  <div className="h-16 w-24 rounded-xl bg-slate-100 overflow-hidden shrink-0 border border-slate-100">
                    <img 
                      src={b.car?.image || "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=300"} 
                      alt={b.car?.name || "Vehicle"} 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-extrabold text-blue-800 text-base uppercase tracking-tight">
                      {b.car?.brand|| "BMW"}  {b.car?.model||"XL7"}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-slate-500">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-slate-400" /> 
                        {new Date(b.pickupDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })} 
                        <span className="text-slate-300">→</span>
                        {new Date(b.returnDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center md:flex-col justify-between md:items-end gap-3 pt-4 md:pt-0 border-t md:border-0 border-slate-100">
                  <span className={`px-2.5 py-1 text-xs font-bold tracking-wider rounded-lg border uppercase ${getStatusStyle(b.status)}`}>
                    {b.status || 'Pending'}
                  </span>
                  <div className="text-right">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Total Amount</span>
                    <span className="font-black text-slate-900 text-lg">${b.price}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}