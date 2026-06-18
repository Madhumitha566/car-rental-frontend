import { createContext, useContext, useState, useEffect } from "react";
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { useNavigate } from "react-router-dom";

export const AppContext = createContext();

// 💡 Explicitly establish your backend entry destination url directly to Axios configuration
export const backendUrl = import.meta.env.VITE_BACKEND_URL || 'https://car-rental-mern-stack.onrender.com';
axios.defaults.baseURL = backendUrl;

export const AppProvider = ({ children }) => {
     const navigate = useNavigate();
     const currency = import.meta.env.VITE_CURRENCY || "$"; 
     
     // States initialized simply and cleanly
     const [token, setToken] = useState(() => localStorage.getItem('token') || null);
     const [user, setUser] = useState(null); 
     const [isOwner, setIsOwner] = useState(false);
     const [showLogin, setShowLogin] = useState(false);
     const [pickupDate, setPickupDate] = useState('');
     const [returnDate, setReturnDate] = useState('');
     const [cars, setCars] = useState([]);

    

     const silentLogout = () => {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
        setIsOwner(false);
     };

     const logout = () => {
        silentLogout();
        toast.success('You have logged out successfully');
        navigate('/login');
     };

     // Only synchronizes the raw token string to localStorage
     useEffect(() => {
         if (token) {
            localStorage.setItem('token', token);
         } else {
            silentLogout();
         }
     }, [token]);

    const value = {
        navigate,
        currency,
        axios,
        user,
        setUser,
        token,
        setToken,
        isOwner,
        setIsOwner,
        showLogin,
        setShowLogin,
        logout,
        cars,     
        setCars,
        pickupDate,
        setPickupDate,
        returnDate,
        setReturnDate,
        backendUrl
    };

    return (
        <AppContext.Provider value={value}>
             {children}
        </AppContext.Provider>
    );
};

export const useAppContext = () => {
    return useContext(AppContext);
};