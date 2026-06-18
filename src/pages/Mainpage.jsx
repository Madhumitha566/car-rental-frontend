import React from 'react'
import Hero from '../components/Hero'
import FeaturedVehicles from '../components/FeaturedVehicles'
import PromoBanner from '../components/PromoBanner'
import Testimonials from '../components/Testimonials'
import Footer from '../components/Footer'

const Mainpage = () => {
  return (
    <div>
      <Hero/>
      <FeaturedVehicles/>
      <PromoBanner/>
      <Testimonials/>
      <Footer/>
    </div>
  )
}

export default Mainpage
