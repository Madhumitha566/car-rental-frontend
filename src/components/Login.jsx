import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-hot-toast'; 
import { backendUrl } from '../App';
import { useAppContext } from '../context/AppContext'; // 🔑 Import your global context hook

const Login = () => {
 
  const { setToken } = useAppContext();
  
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(`${backendUrl}/api/user/login`, formData);
      const data = response.data;

      if (data.success) {
        localStorage.setItem('token', data.token);

        setToken(data.token);

        toast.success(data.message || "Logged in successfully!");

       
        if (data.role === 'owner') {
          navigate('/change-role'); 
        } else {
          navigate('/'); 
        }
      } else {
        toast.error(data.message || "Login failed");
      }
    } catch (error) {
      console.error('Login Error:', error);
      toast.error(error.response?.data?.message || "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-[85vh] flex items-center justify-center bg-gray-50 px-4 sm:px-6 lg:px-8">
      
      {/* Container Card */}
      <div className="w-full max-w-md bg-white border border-gray-200/60 rounded-2xl shadow-sm p-8 sm:p-10 text-left">
        
        {/* Header Block */}
        <div className="mb-8 text-center sm:text-left">
          <h1 className="text-2xl font-bold text-gray-900 mb-1.5 tracking-tight">Account Sign In</h1>
          <p className="text-xs text-gray-400 font-medium">Enter your credentials to access your booking dashboard.</p>
        </div>

        {/* Form Block */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
              Email Address
            </label>
            <input 
              type="email" 
              required
              disabled={loading}
              placeholder="name@example.com"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full text-sm border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder-gray-300 text-gray-700 font-medium disabled:bg-gray-100"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                Password
              </label>
              <a href="#" className="text-[11px] font-semibold text-blue-600 hover:underline">
                Forgot password?
              </a>
            </div>
            <input 
              type="password" 
              required
              disabled={loading}
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              className="w-full text-sm border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder-gray-300 text-gray-700 disabled:bg-gray-100"
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-[#2563EB] hover:bg-blue-700 text-white font-semibold text-sm py-3.5 rounded-xl transition-colors shadow-sm mt-2 flex items-center justify-center disabled:bg-blue-400 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Verifying...
              </span>
            ) : "Sign In"}
          </button>
        </form>

        <p className="text-xs text-gray-500 font-medium text-center mt-8">
          Don't have an account?{' '}
          <Link to="/signup" className="text-blue-600 font-bold hover:underline">
            Create account
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Login;