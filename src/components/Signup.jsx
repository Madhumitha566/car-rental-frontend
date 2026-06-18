 import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { useAppContext } from '../context/AppContext'; // 💡 Import your global state hook

const Signup = () => {
  
  const { setToken, navigate, backendUrl } = useAppContext();

  const [formData, setFormData] = useState({ fullName: '', email: '', password: '', terms: false });
  const [loading, setLoading] = useState(false); // Loading tracker state

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Safety check for password length requirement on frontend side
    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters long');
      return;
    }

    setLoading(true);

    try {
      // 💡 Map keys to what your backend expects: 'name', 'email', 'password'
      const payload = {
        name: formData.fullName,
        email: formData.email,
        password: formData.password
      };

      // Fire POST request to your user registration endpoint
      const response = await axios.post(`${backendUrl}/api/user/register`, payload);
      const data = response.data;

      if (data.success) {
        // 💾 Store the JWT token to browser storage and context state immediately
        localStorage.setItem('token', data.token);
        setToken(data.token);

        toast.success(data.message || 'Account created successfully!');

        // 🗺️ Redirect according to the assigned role returned by your backend
        if (data.role === 'owner') {
          navigate('/change-role');
        } else {
          navigate('/');
        }
      } else {
        toast.error(data.message || 'Registration failed');
      }
    } catch (error) {
      console.error('Signup Error:', error);
      toast.error(error.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-[85vh] flex items-center justify-center bg-gray-50 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md bg-white border border-gray-200/60 rounded-2xl shadow-sm p-8 sm:p-10 text-left">
        
        {/* Header Block */}
        <div className="mb-8 text-center sm:text-left">
          <h1 className="text-2xl font-bold text-gray-900 mb-1.5 tracking-tight">Create Account</h1>
          <p className="text-xs text-gray-400 font-medium">Join us to unlock premium rates and seamless vehicle access.</p>
        </div>

        {/* Form Block */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">Full Name</label>
            <input 
              type="text" 
              required
              disabled={loading}
              placeholder="John Doe"
              value={formData.fullName}
              onChange={(e) => setFormData({...formData, fullName: e.target.value})}
              className="w-full text-sm border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder-gray-300 text-gray-700 font-medium disabled:bg-gray-50 disabled:text-gray-400"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">Email Address</label>
            <input 
              type="type" 
              type="email" 
              required
              disabled={loading}
              placeholder="name@example.com"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full text-sm border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder-gray-300 text-gray-700 font-medium disabled:bg-gray-50 disabled:text-gray-400"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">Password</label>
            <input 
              type="password" 
              required
              disabled={loading}
              placeholder="Minimum 6 characters"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              className="w-full text-sm border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder-gray-300 text-gray-700 disabled:bg-gray-50"
            />
          </div>

          {/* Terms and Conditions Checkbox */}
          <div className="flex items-start gap-2.5 pt-1">
            <input 
              type="checkbox" 
              id="terms"
              required
              disabled={loading}
              checked={formData.terms}
              onChange={(e) => setFormData({...formData, terms: e.target.checked})}
              className="w-4 h-4 mt-0.5 accent-[#2563EB] rounded cursor-pointer disabled:cursor-not-allowed"
            />
            <label htmlFor="terms" className="text-xs text-gray-500 leading-normal select-none cursor-pointer">
              I agree to the <a href="#" className="text-blue-600 font-semibold hover:underline">Terms of Service</a> and <a href="#" className="text-blue-600 font-semibold hover:underline">Privacy Policy</a>.
            </label>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-[#2563EB] hover:bg-blue-700 text-white font-semibold text-sm py-3.5 rounded-xl transition-colors shadow-sm mt-2 flex justify-center items-center disabled:bg-blue-400 disabled:cursor-not-allowed"
          >
            {loading ? (
              <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            ) : (
              'Get Started'
            )}
          </button>
        </form>

        {/* Redirect Options Footer Panel */}
        <p className="text-xs text-gray-500 font-medium text-center mt-8">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-600 font-bold hover:underline">Sign in</Link>
        </p>

      </div>
    </div>
  );
};

export default Signup;