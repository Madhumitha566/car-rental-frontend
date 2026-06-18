import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar';
import Mainpage from './pages/Mainpage';
import { Routes,Route } from 'react-router-dom'
import Cars from './components/Cars';
import Login from './components/Login';
import Signup from './components/Signup';
import CarDetails from './components/CarDetails'
import MyBooking from './components/MyBooking';
import AdminDashboard from './components/AdminDashboard';
import AddCar from './components/AddCar';
import ManageCar from './components/ManageCar';
import ManageBooking from './components/ManageBooking';
import {Toaster} from 'react-hot-toast'
export const backendUrl='https://car-rental-mern-stack.onrender.com'
import { Navigate } from 'react-router-dom';
import ProtectedRoute from './pages/ProtectedRoute';
function App() {
  return(
    <>
    <Toaster/>
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Mainpage/>}/>
        <Route path='/cars' element={<Cars/>}/>
        <Route path='/login' element={<Login/>} />
        <Route path='/signup' element={<Signup/>} />
        <Route path="/car/:id" element={<CarDetails/>} />
        <Route path="/my-bookings" element={<MyBooking/>} />
         <Route element={<ProtectedRoute allowedRoles={['owner']} />}>
            <Route path="/change-role" element={<AdminDashboard />} />
          </Route>
        <Route path='/add-cars' element={<AddCar/>}/>
        <Route path='/manage-cars' element={<ManageCar/>}/>
        <Route path='/manage-bookings' element={<ManageBooking/>}/>
      </Routes>
    </div>
     </>
  )
};

 


export default App
