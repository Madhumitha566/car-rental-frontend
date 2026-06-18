import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast'; 
import AddCar from './AddCar'; 
import ManageCar from './ManageCar';
import ManageBooking from './ManageBooking';
import { useAppContext } from '../context/AppContext'; 

const icons = {
  dashboard: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4zM14 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2v-4z" />
    </svg>
  ),
  addCar: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  manageCars: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
    </svg>
  ),
  manageBookings: (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
    </svg>
  ),
  carBadge: (
    <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  calendarBadge: (
    <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  userAvatar: (
    <svg className="w-10 h-10 text-gray-400 bg-gray-200 rounded-full" fill="currentColor" viewBox="0 0 24 24">
      <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  )
};

const AdminDashboard = () => {
  const [currentView, setCurrentView] = useState('dashboard');
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false); 

  const { token, user, logout, backendUrl } = useAppContext();

  useEffect(() => {
    const fetchDashboardData = async () => {
      if (!token) return; 
      setLoading(true); 
      try {
        const response = await axios.post(`${backendUrl}/api/owner/dashboard`, {}, {
          headers: { 
            token: token,            
            authorization: `Bearer ${token}`   
          }
        });
       
        if (response.data.success) {
          setMetrics(response.data.dashboardData || response.data);
        } else {
          toast.error(response.data.message || "Failed to fetch dashboard metrics");
        }
      } catch (error) {
        console.error("Dashboard metric resolution failure:", error);
        toast.error("Error connecting to server dashboard routes");
      } finally {
        setLoading(false);
      }
    };

    if (currentView === 'dashboard' && backendUrl) {
      fetchDashboardData();
    }
  }, [currentView, token, backendUrl]); 

  const handleNavClick = (viewName) => {
    setCurrentView(viewName);
    setMobileMenuOpen(false);
  };

  const renderWorkspaceContent = () => {
    switch (currentView) {
      case 'add-car':
        return <AddCar />;
      case 'manage-cars':
        return <ManageCar />;
      case 'manage-bookings':
        return <ManageBooking />;
      case 'dashboard':
      default:
        if (loading) {
          return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-gray-400 gap-2">
              <svg className="animate-spin h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              <span className="text-xs font-semibold">Loading Live Fleet Matrix...</span>
            </div>
          );
        }

        return (
          <>
            <div className="mb-6">
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight mb-1">Admin Dashboard</h1>
              <p className="text-xs text-gray-400 max-w-xl leading-relaxed">
                Monitor overall platform performance including total cars, bookings, revenue, and recent activities.
              </p>
            </div>

            {/* METRICS COUNTING GRID SYSTEM */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <div className="bg-white border border-gray-100 rounded-xl p-4 flex justify-between items-start shadow-sm">
                <div>
                  <span className="block text-[10px] sm:text-[11px] font-bold text-gray-400 uppercase tracking-wide mb-1">Total Cars</span>
                  <span className="text-lg sm:text-xl font-black text-gray-900">{metrics?.totalCars || 0}</span>
                </div>
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">{icons.carBadge}</div>
              </div>
              
              <div className="bg-white border border-gray-100 rounded-xl p-4 flex justify-between items-start shadow-sm">
                <div>
                  <span className="block text-[10px] sm:text-[11px] font-bold text-gray-400 uppercase tracking-wide mb-1">Total Bookings</span>
                  <span className="text-lg sm:text-xl font-black text-gray-900">{metrics?.totalBookings || 0}</span>
                </div>
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">{icons.calendarBadge}</div>
              </div>

              {/* Fixed: Directly reading the flat count property sent from backend */}
              <div className="bg-white border border-gray-100 rounded-xl p-4 flex justify-between items-start shadow-sm">
                <div>
                  <span className="block text-[10px] sm:text-[11px] font-bold text-gray-400 uppercase tracking-wide mb-1">Pending Bookings</span>
                  <span className="text-lg sm:text-xl font-black text-gray-900">{metrics?.pendingBookings || 0}</span>
                </div>
                <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>

              {/* Fixed: Directly reading the flat count property sent from backend */}
              <div className="bg-white border border-gray-100 rounded-xl p-4 flex justify-between items-start shadow-sm">
                <div>
                  <span className="block text-[10px] sm:text-[11px] font-bold text-gray-400 uppercase tracking-wide mb-1">Confirmed Bookings</span>
                  <span className="text-lg sm:text-xl font-black text-gray-900">{metrics?.completedBookings || 0}</span>
                </div>
                <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* RECENT BOOKINGS & REVENUE */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
              <div className="lg:col-span-2 bg-white border border-gray-100 rounded-2xl p-4 sm:p-5 shadow-sm space-y-4">
                <div>
                  <h3 className="text-sm font-extrabold text-gray-900 tracking-tight">Recent Bookings</h3>
                  <p className="text-[11px] text-gray-400 font-medium">Latest customer bookings</p>
                </div>
                
                <div className="divide-y divide-gray-50 overflow-x-auto">
                  {metrics?.recentBookings && metrics.recentBookings.length > 0 ? (
                    metrics.recentBookings.map((item) => (
                      <div key={item._id} className="flex items-center justify-between py-3 gap-4 first:pt-0 last:pb-0 min-w-[300px]">
                        <div className="flex items-center gap-3">
                          {item.car?.image ? (
                            <img src={item.car.image} alt="car" className="w-8 h-8 rounded-lg object-cover bg-gray-100 shrink-0" />
                          ) : (
                            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">{icons.calendarBadge}</div>
                          )}
                          <div>
                            <h4 className="text-xs font-bold text-gray-900">{item.car.brand || 'Unknown Vehicle'}</h4>
                            <span className="text-[10px] text-gray-400 font-medium">
                              {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : 'N/A'}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-4 sm:gap-6 shrink-0">
                          <span className="text-xs font-bold text-gray-800">${item.price || 0}</span>
                          <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-1 rounded-md border ${
                            item.status === 'confirmed'
                              ? 'text-emerald-600 bg-emerald-50 border-emerald-100/40' 
                              : item.status === 'cancelled'
                              ? 'text-rose-600 bg-rose-50 border-rose-100/40'
                              : 'text-amber-600 bg-amber-50 border-amber-100/40'
                          }`}>
                            {item.status || 'pending'}
                          </span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-gray-400 py-4 text-center">No recent reservations found.</p>
                  )}
                </div>
              </div>

              <div className="lg:col-span-1 bg-white border border-gray-100 rounded-2xl p-5 shadow-sm flex flex-col justify-between min-h-[140px] sm:min-h-[180px]">
                <div>
                  <h3 className="text-sm font-extrabold text-gray-900 tracking-tight">Total Revenue</h3>
                  <p className="text-[11px] text-gray-400 font-medium">Gross income aggregate yield</p>
                </div>
                <div className="mt-4">
                  <span className="text-2xl sm:text-3xl font-black text-blue-600 tracking-tight">
                  ${metrics?.totalRevenue || 0}
                  </span>
                </div>
              </div>
            </div>
          </>
        );
    }
  };

  const renderNavButtons = () => {
    const navItems = [
      { id: 'dashboard', label: 'Dashboard', icon: icons.dashboard },
      { id: 'add-car', label: 'Add Car', icon: icons.addCar },
      { id: 'manage-cars', label: 'Manage Cars', icon: icons.manageCars },
      { id: 'manage-bookings', label: 'Manage Bookings', icon: icons.manageBookings },
    ];

    return navItems.map((item) => (
      <button 
        key={item.id}
        onClick={() => handleNavClick(item.id)}
        className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-bold transition-all
          ${currentView === item.id 
            ? 'text-blue-600 bg-blue-50/60 md:border-r-4 md:border-blue-600 font-extrabold' 
            : 'text-gray-400 hover:bg-gray-50/50 hover:text-gray-600'}`}
      >
        {item.icon}
        <span>{item.label}</span>
      </button>
    ));
  };

  return (
    <div className="w-full min-h-screen bg-white flex flex-col md:flex-row text-left font-sans antialiased">
      
      <header className="w-full h-16 bg-white border-b border-gray-100 flex md:hidden items-center justify-between px-4 sticky top-0 z-50">
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 -ml-2 text-gray-500 hover:text-gray-700 focus:outline-none"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
        
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-gray-800 tracking-tight">{user?.name || "Richard Sanford"}</span>
          <div className="w-8 h-8 rounded-full overflow-hidden border border-gray-100 flex items-center justify-center">
            <svg className="w-7 h-7 text-gray-400 bg-gray-200 rounded-full" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>
        </div>
      </header>

      <div className={`fixed inset-0 z-40 md:hidden transition-opacity duration-300 ${mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
        <div className="absolute inset-0 bg-gray-950/20 backdrop-blur-xs" onClick={() => setMobileMenuOpen(false)} />
        
        <aside className={`absolute top-0 bottom-0 left-0 w-64 bg-white border-r border-gray-100 flex flex-col pt-20 justify-between pb-6 transition-transform duration-300 transform ${mobileMenuOpen ? "translate-x-0" : "-translate-x-full"}`}>
          <nav className="space-y-1 px-3">
            {renderNavButtons()}
          </nav>
          
          <div className="px-4">
            <button 
              onClick={logout} 
              className="w-full flex items-center justify-between px-4 py-2.5 text-xs font-bold text-red-600 bg-red-50/30 rounded-xl border border-dashed border-red-100"
            >
              <span>Logout Account</span>
              <svg className="w-3.5 h-3.5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </button>
          </div>
        </aside>
      </div>

      <aside className="hidden md:flex w-60 lg:w-64 border-r border-gray-100 flex-col pt-8 shrink-0 justify-between pb-6 h-screen sticky top-0 bg-white">
        <div>
          <div className="flex flex-col items-center px-6 mb-8 text-center">
            <div className="w-12 h-12 rounded-full overflow-hidden mb-3 border border-gray-100 flex items-center justify-center">
              {icons.userAvatar}
            </div>
            <h2 className="text-sm font-bold text-gray-800 tracking-tight">
              {user?.name || "Richard Sanford"}
            </h2>
          </div>

          <nav className="space-y-1 px-3">
            {renderNavButtons()}
          </nav>
        </div>

        <div className="px-4">
          <button 
            onClick={logout} 
            className="w-full flex items-center justify-between px-4 py-2.5 text-xs font-bold text-red-600 hover:text-red-700 hover:bg-red-50/60 rounded-xl transition-all duration-200 group border border-dashed border-red-100"
          >
            <span>Logout Account</span>
            <svg className="w-3.5 h-3.5 text-red-500 transform transition-transform duration-200 group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </button>
        </div>
      </aside>

      <main className="flex-1 p-4 sm:p-6 lg:p-10 bg-white overflow-y-auto">
        {renderWorkspaceContent()}
      </main>
    </div>
  );
};

export default AdminDashboard;