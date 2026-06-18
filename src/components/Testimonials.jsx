import React from 'react';
import { assets } from '../assets/assets';

const Testimonials = () => {
  const reviewsList = [
    { id: 1, img: assets.testimonial_image_1, name: "Emma Rodriguez" },
    { id: 2, img: assets.testimonial_image_2, name: "Emma Rodriguez" },
    { id: 3, img: assets.testimonial_image_1, name: "Emma Rodriguez" }
  ];

  return (
    <section className="py-16 px-4 max-w-7xl mx-auto bg-white">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-3">What Our Customers Say</h2>
        <p className="text-gray-500 max-w-xl mx-auto text-sm">
          Discover why discerning travelers choose StayVenture for their luxury accommodations around the world.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviewsList.map((review, idx) => (
          <div key={idx} className="bg-white border border-gray-100 shadow-sm rounded-2xl p-6 flex flex-col justify-between text-left">
            <div>
              {/* Profile Block */}
              <div className="flex items-center gap-3 mb-4">
                <img src={review.img} alt={review.name} className="w-10 h-10 rounded-full object-cover bg-gray-100" />
                <div>
                  <h4 className="text-xs font-bold text-gray-900">{review.name}</h4>
                  <p className="text-[10px] text-gray-400">Barcelona, Spain</p>
                </div>
              </div>

              {/* Static Star Rating Mapped Array row */}
              <div className="flex items-center gap-0.5 mb-3">
                {[...Array(5)].map((_, i) => (
                  <img key={i} src={assets.star_icon} alt="Star Rating" className="w-3.5 h-3.5 object-contain" />
                ))}
              </div>

              <p className="text-xs text-gray-500 leading-relaxed italic">
                "I've used many booking platforms before, but none compare to the personalized experience and attention to detail that CarRental provides."
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;