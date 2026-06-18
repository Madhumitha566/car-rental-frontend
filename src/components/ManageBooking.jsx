import React, { useState, useEffect } from 'react';
import { Loader2, Calendar, User, ChevronDown, DollarSign } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const ManageBooking = () => {
  const { backendUrl } = useAppContext();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actioningId, setActioningId] = useState(null);
  
  // Controls which row's or card's dropdown menu is visible
  const [activeDropdown, setActiveDropdown] = useState(null);

  const fetchOwnerBookings = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${backendUrl}/api/booking/owner`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      });
      const data = await res.json();
      if (data.success) {
        setBookings(data.booking || []);
      } else {
        console.error("Backend warning:", data.message);
      }
    } catch (err) {
      console.error("Owner operations fault:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (backendUrl) fetchOwnerBookings();
  }, [backendUrl]);

  const handleDropdownToggle = (e, bookingId) => {
    e.stopPropagation();
    setActiveDropdown(prev => (prev === bookingId ? null : bookingId));
  };

  const handleActionClick = async (bookingId, newStatus) => {
    setActiveDropdown(null);
    try {
      setActioningId(bookingId);
      const res = await fetch(`${backendUrl}/api/booking/status`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ bookingId, status: newStatus }) 
      });
      const data = await res.json();
      
      if (data.success) {
        setBookings(prev => 
          prev.map(b => b._id === bookingId ? { ...b, status: newStatus } : b)
        );
      } else {
        alert(data.message || "Failed to update tracking state.");
      }
    } catch (err) {
      alert("System routing request aborted.");
    } finally {
      setActioningId(null);
    }
  };

  const getStatusBadgeStyles = (status) => {
    switch (status?.toLowerCase()) {
      case 'confirmed': return 'bg-emerald-50 text-emerald-600 border-emerald-100/60';
      case 'cancelled': return 'bg-rose-50 text-rose-600 border-rose-100/60';
      case 'pending':
      default: return 'bg-amber-50 text-amber-600 border-amber-100/60';
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-white">
        <Loader2 className="animate-spin text-blue-600 h-8 w-8" />
      </div>
    );
  }

  return (
    <div className="w-full text-left bg-white min-h-screen px-2 py-4 sm:px-6 lg:px-8">
      <div className="mb-6">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight mb-1">Manage Bookings</h1>
        <p className="text-xs text-gray-400 max-w-xl">Track customer reservations and manage fleet requests.</p>
      </div>

      {bookings.length === 0 ? (
        <div className="w-full bg-white border border-gray-100 rounded-xl shadow-sm p-12 text-center text-gray-400 text-xs font-medium">
          No active rental contract proposals.
        </div>
      ) : (
        <div className="w-full space-y-4">
          
          {/* ==================== MOBILE & TABLET LAYOUT (UI Cards) ==================== */}
          <div className="grid grid-cols-1 gap-4 md:hidden">
            {bookings.map((booking) => (
              <div key={booking._id} className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm space-y-3.5 relative">
                
                {/* Header Row: Vehicle details and Dropdown actions */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-10 rounded bg-gray-100 shrink-0 overflow-hidden border border-gray-50">
                      {booking.car?.image && (
                        <img src={booking.car.image} alt="" className="w-full h-full object-cover" />
                      )}
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="font-bold text-gray-900 truncate text-sm">{booking.car?.brand || "Unknown Vehicle"}</span>
                      <span className="text-[11px] text-gray-400 flex items-center gap-1 mt-0.5">
                        <User className="h-3 w-3 shrink-0" /> <span className="truncate">{booking.user?.name || "Deleted User"}</span>
                      </span>
                    </div>
                  </div>

                  {/* Actions Dropdown for Mobile */}
                  {booking.status?.toLowerCase() === 'pending' && (
                    <div className="relative shrink-0">
                      <button
                        type="button"
                        disabled={actioningId === booking._id}
                        onClick={(e) => handleDropdownToggle(e, booking._id)}
                        onBlur={() => setTimeout(() => setActiveDropdown(null), 200)}
                        className="inline-flex items-center justify-between gap-1.5 bg-white border border-gray-200 hover:border-gray-300 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold text-gray-600 min-w-[76px] disabled:opacity-50 transition-all cursor-pointer"
                      >
                        <span>Options</span>
                        <ChevronDown className={`w-3 h-3 text-gray-400 transition-transform duration-150 ${activeDropdown === booking._id ? 'rotate-180' : ''}`} />
                      </button>

                      {activeDropdown === booking._id && (
                        <div className="absolute right-0 mt-1 w-28 bg-white border border-gray-200 rounded-lg shadow-xl py-1 z-50 text-left divide-y divide-gray-50 focus:outline-none">
                          <button 
                            type="button" 
                            onMouseDown={() => handleActionClick(booking._id, 'confirmed')}
                            className="w-full block px-3 py-2 text-[11px] font-bold text-emerald-600 text-left hover:bg-emerald-50 transition-colors cursor-pointer"
                          >
                            Approve
                          </button>
                          <button 
                            type="button" 
                            onMouseDown={() => handleActionClick(booking._id, 'cancelled')} 
                            className="w-full block px-3 py-2 text-[11px] font-bold text-rose-500 text-left hover:bg-rose-50 transition-colors cursor-pointer"
                          >
                            Reject
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Info Split Row: Timeframe Schedules and Pricing matrix */}
                <div className="pt-2 border-t border-gray-50 flex flex-wrap gap-x-6 gap-y-2 items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 text-gray-600 font-medium">
                    <Calendar className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                    <span>
                      {new Date(booking.pickupDate).toLocaleDateString()} - {new Date(booking.returnDate).toLocaleDateString()}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="text-gray-900 font-bold text-sm flex items-center">
                      <span>${booking.price}</span>
                    </div>
                    <span className={`inline-block text-[9px] font-bold px-2 py-0.5 rounded-full border tracking-wide uppercase ${getStatusBadgeStyles(booking.status)}`}>
                      {booking.status || 'pending'}
                    </span>
                  </div>
                </div>

              </div>
            ))}
          </div>

          {/* ==================== DESKTOP WORKSPACE LAYOUT (Data Table) ==================== */}
          <div className="hidden md:block w-full bg-white border border-gray-100 rounded-xl shadow-sm overflow-visible">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-100 text-gray-400 text-[11px] font-bold uppercase tracking-wider bg-gray-50/40">
                  <th className="py-3.5 px-6 w-1/4">Car & Renter</th>
                  <th className="py-3.5 px-6 w-1/4">Date Range</th>
                  <th className="py-3.5 px-6 w-1/6">Total Yield</th>
                  <th className="py-3.5 px-6 w-1/6">Status</th>
                  <th className="py-3.5 px-6 w-1/6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-xs font-medium text-gray-700">
                {bookings.map((booking) => (
                  <tr key={booking._id} className="hover:bg-gray-50/20 transition-colors">
                    
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-8 rounded bg-gray-100 shrink-0 overflow-hidden">
                          {booking.car?.image && <img src={booking.car.image} alt="" className="w-full h-full object-cover" />}
                        </div>
                        <div className="flex flex-col truncate">
                          <span className="font-bold text-gray-900 truncate">{booking.car?.brand || "Unknown Vehicle"}</span>
                          <span className="text-[10px] text-gray-400 flex items-center gap-1">
                            <User className="h-2.5 w-2.5" /> {booking.user?.name || "Deleted User"}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td className="py-4 px-6 text-gray-800 font-semibold">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3 text-gray-300" />
                        {new Date(booking.pickupDate).toLocaleDateString()} - {new Date(booking.returnDate).toLocaleDateString()}
                      </span>
                    </td>

                    <td className="py-4 px-6 text-gray-900 font-bold">${booking.price}</td>

                    <td className="py-4 px-6">
                      <span className={`inline-block text-[10px] font-bold px-2.5 py-0.5 rounded-full border tracking-wide uppercase ${getStatusBadgeStyles(booking.status)}`}>
                        {booking.status || 'pending'}
                      </span>
                    </td>

                    <td className="py-4 px-6 text-right relative overflow-visible">
                      {booking.status?.toLowerCase() === 'pending' && (
                        <div className="inline-block text-left relative">
                          <button
                            type="button"
                            disabled={actioningId === booking._id}
                            onClick={(e) => handleDropdownToggle(e, booking._id)}
                            onBlur={() => setTimeout(() => setActiveDropdown(null), 200)}
                            className="inline-flex items-center justify-between gap-2 bg-white border border-gray-200 hover:border-gray-300 rounded-lg px-3 py-1.5 text-[11px] font-semibold text-gray-600 min-w-[84px] disabled:opacity-50 transition-all cursor-pointer"
                          >
                            <span>Options</span>
                            <ChevronDown className={`w-3 h-3 text-gray-400 transition-transform duration-150 ${activeDropdown === booking._id ? 'rotate-180' : ''}`} />
                          </button>

                          {activeDropdown === booking._id && (
                            <div className="absolute right-0 mt-1 w-28 bg-white border border-gray-200 rounded-lg shadow-xl py-1 z-50 text-left divide-y divide-gray-50 focus:outline-none">
                              <button 
                                type="button" 
                                onMouseDown={() => handleActionClick(booking._id, 'confirmed')}
                                className="w-full block px-3 py-2 text-[11px] font-bold text-emerald-600 text-left hover:bg-emerald-50 transition-colors cursor-pointer"
                              >
                                Approve
                              </button>
                              <button 
                                type="button" 
                                onMouseDown={() => handleActionClick(booking._id, 'cancelled')} 
                                className="w-full block px-3 py-2 text-[11px] font-bold text-rose-500 text-left hover:bg-rose-50 transition-colors cursor-pointer"
                              >
                                Reject
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      )}
    </div>
  );
};

export default ManageBooking;