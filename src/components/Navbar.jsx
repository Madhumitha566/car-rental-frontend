import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { assets, menuLinks } from '../assets/assets'; 
// Import your custom App Context hook wrapper
import { useAppContext } from '../context/AppContext'; 

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  // Destructure state values and your global logout engine function directly from Context
  const { token, isOwner, logout } = useAppContext();

  // Determine auth presence directly based on global context token existence
  const isLoggedIn = !!token;

  const handleLogoutClick = () => {
    logout();          // Runs central context cleanups, shows success toast alert, and redirects
    setIsOpen(false);  // Closes mobile utility drawer panel
  };

  return (
    <nav className="w-full bg-[#F8FAFC] border-b border-gray-200 px-4 sm:px-6 lg:px-8 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto h-16 flex items-center justify-between gap-4">
        
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <img src={assets.logo} alt="Logo" className="h-8 w-auto object-contain" />
        </Link>

        {/* Desktop Navigation Links & Actions */}
        <div className="hidden md:flex items-center justify-between flex-1 max-w-4xl ml-8">
          
          {/* Navigation Links */}
          <div className="flex items-center gap-8 text-sm font-medium">
            {menuLinks.map((link, idx) => (
              <NavLink
                key={idx}
                to={link.path}
                className={({ isActive }) =>
                  `transition-colors duration-200 ${
                    isActive ? 'text-blue-600 font-semibold' : 'text-gray-600 hover:text-gray-900'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Actions Block */}
          <div className="flex items-center gap-6 flex-1 max-w-xl justify-end">
            
            {/* Search Input Bar */}
            <div className="relative w-full max-w-xs">
              <input
                type="text"
                placeholder="Search cars"
                className="w-full bg-white text-sm pl-4 pr-10 py-2 rounded-full border border-gray-200 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-gray-700 placeholder-gray-400"
              />
              <img 
                src={assets.search_icon} 
                alt="Search" 
                className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 object-contain text-gray-400" 
              />
            </div>

            {/* List Cars Utility Link - Only renders if logged in */}
            {isLoggedIn && (
              <Link to="/owner" className="text-sm font-medium text-gray-600 hover:text-gray-900 shrink-0 transition-colors">
                List cars
              </Link>
            )}

            {/* Auth Condition Element Panel */}
            <div className="flex items-center gap-4 pl-2 border-l border-gray-200">
              {isLoggedIn ? (
                <div className="flex items-center gap-3">
                  
                  {/* Profile Image - Renders ONLY if global user data state determines they are an Owner */}
                  {isOwner && (
                    <img 
                      src={assets.user_profile} 
                      alt="Owner Profile" 
                      className="w-8 h-8 rounded-full border border-gray-100 object-cover cursor-pointer" 
                    />
                  )}
                  
                  <button 
                    onClick={handleLogoutClick}
                    className="text-xs font-semibold text-gray-500 hover:text-red-600 transition-colors duration-200"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                /* Default public view layout button configuration */
                <Link 
                  to="/login" 
                  className="bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-semibold px-5 py-2.5 rounded-full transition-colors shadow-sm"
                >
                  Login
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 p-2 focus:outline-none">
            <img src={isOpen ? assets.close_icon : assets.menu_icon} alt="Toggle Menu" className="w-6 h-6 object-contain" />
          </button>
        </div>
      </div>

      {/* Mobile Context Menu View Drawer */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-200 py-4 space-y-4 px-2 bg-[#F8FAFC]">
          <div className="space-y-1">
            {menuLinks.map((link, idx) => (
              <NavLink
                key={idx}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md text-base font-medium ${
                    isActive ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-100'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            {/* Mobile List Cars Link */}
            {isLoggedIn && (
              <Link to="/owner" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-gray-100">
                List cars
              </Link>
            )}
            
            {/* Mobile Auth UI */}
            {isLoggedIn ? (
              <div className="space-y-2 pt-2 border-t border-gray-100">
                
                {/* Mobile Owner Profile Image Badge */}
                {isOwner && (
                  <div className="flex items-center gap-2 px-3 py-1">
                    <img 
                      src={assets.user_profile} 
                      alt="Owner Profile" 
                      className="w-7 h-7 rounded-full object-cover" 
                    />
                    <span className="text-xs font-medium text-gray-400">Owner Panel</span>
                  </div>
                )}
                
                <button 
                  onClick={handleLogoutClick} 
                  className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-bold text-gray-400 hover:text-red-600 hover:bg-red-50/40 transition-all duration-150"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/login" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-semibold text-blue-600 hover:bg-blue-50 rounded-md">
                Login / Sign Up
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;