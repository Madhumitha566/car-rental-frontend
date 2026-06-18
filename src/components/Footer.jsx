import React from 'react';
import { assets } from '../assets/assets';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8 px-4 mt-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Newsletter Content Signup Form */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Never Miss a Deal!</h2>
          <p className="text-xs text-gray-400 mb-6">Subscribe to get the latest offers, new collections, and exclusive discounts.</p>
          
          <div className="flex flex-col sm:flex-row items-stretch justify-center gap-2 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="flex-1 text-xs border border-gray-200 px-4 py-3 rounded-xl focus:outline-none focus:border-blue-500" 
            />
            <button className="bg-[#2563EB] hover:bg-blue-700 text-white font-semibold text-xs px-6 py-3 rounded-xl transition-colors shrink-0">
              Subscribe Now
            </button>
          </div>
        </div>

        {/* Global Directory Grid Mapping */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 border-b border-gray-100 pb-12 mb-6 text-xs text-left">
          
          {/* Main Brand Profile Column */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <img src={assets.logo} alt="CarRental Logo" className="h-6 w-auto object-contain" />
            </div>
            <p className="text-gray-400 leading-relaxed max-w-xs mb-4">
              Premium car rental service with a wide selection of luxury and everyday vehicles for all your driving needs.
            </p>
            
            {/* Social Asset Icons Column Grid */}
            <div className="flex items-center gap-4">
              <img src={assets.facebook_logo} alt="Facebook" className="w-4 h-4 object-contain cursor-pointer opacity-70 hover:opacity-100" />
              <img src={assets.instagram_logo} alt="Instagram" className="w-4 h-4 object-contain cursor-pointer opacity-70 hover:opacity-100" />
              <img src={assets.twitter_logo} alt="Twitter" className="w-4 h-4 object-contain cursor-pointer opacity-70 hover:opacity-100" />
              <img src={assets.gmail_logo} alt="Gmail" className="w-4 h-4 object-contain cursor-pointer opacity-70 hover:opacity-100" />
            </div>
          </div>

          {/* Directory Navigation Blocks */}
          <div>
            <h4 className="font-bold text-gray-900 mb-4 uppercase tracking-wider text-[10px]">Quick Links</h4>
            <ul className="space-y-3 font-medium text-gray-500">
              <li><a href="#" className="hover:text-gray-900">Home</a></li>
              <li><a href="#" className="hover:text-gray-900">Browse Cars</a></li>
              <li><a href="#" className="hover:text-gray-900">List Your Car</a></li>
              <li><a href="#" className="hover:text-gray-900">About Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-4 uppercase tracking-wider text-[10px]">Resources</h4>
            <ul className="space-y-3 font-medium text-gray-500">
              <li><a href="#" className="hover:text-gray-900">Help Center</a></li>
              <li><a href="#" className="hover:text-gray-900">Terms of Service</a></li>
              <li><a href="#" className="hover:text-gray-900">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-4 uppercase tracking-wider text-[10px]">Contact</h4>
            <address className="not-italic space-y-3 font-medium text-gray-500">
              <p>123 Luxury Drive</p>
              <p>San Francisco, CA 94107</p>
              <p>+1 (555) 123-4567</p>
            </address>
          </div>

        </div>

        <p className="text-[10px] text-gray-400 text-left">© 2026 CarRental. All rights reserved.</p>

      </div>
    </footer>
  );
};

export default Footer;