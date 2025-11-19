import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { loadFromLocalStorage } from '../utils/localStorage';

const RestaurantDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [restaurant, setRestaurant] = useState(null);

  useEffect(() => {
    if (location.state?.restaurant) {
      setRestaurant(location.state.restaurant);
    } else {
      navigate('/home');
    }
  }, [location, navigate]);

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  // Mock menu data
  const menuItems = [
    { category: 'Starters', items: ['Paneer Tikka', 'Chicken Wings', 'Spring Rolls'] },
    { category: 'Main Course', items: ['Butter Chicken', 'Dal Makhani', 'Biryani'] },
    { category: 'Desserts', items: ['Gulab Jamun', 'Ice Cream', 'Kheer'] },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-4">
          <button
            onClick={() => {
              if (location.state?.returnPath === '/person-stories' && location.state?.returnState) {
                navigate(location.state.returnPath, { state: location.state.returnState });
              } else {
                navigate(location.state?.returnPath || '/home');
              }
            }}
            className="text-primary font-semibold"
          >
            ← Back
          </button>
          <h1 className="text-2xl font-bold text-primary">Restaurant Details</h1>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold text-black mb-2">{restaurant.name}</h2>
              {restaurant.verified && (
                <div className="inline-flex items-center gap-1 bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-semibold mb-2">
                  <span>✓</span>
                  <span>EazyDiner Verified</span>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-4">
            {restaurant.verified && (
              <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="inline-flex items-center gap-1 bg-primary text-white px-2 py-1 rounded-full text-xs font-semibold">
                    <span>✓</span>
                    <span>EazyDiner Verified</span>
                  </div>
                </div>
                <p className="text-sm text-gray-700">
                  This restaurant is verified by EazyDiner. If you don't get a table after booking, you'll receive a full refund.
                </p>
              </div>
            )}

            <div>
              <h3 className="font-semibold text-black mb-2">Average Wait Time</h3>
              <p className="text-gray-700">{restaurant.avgWaitTime || '15-20 minutes'}</p>
            </div>

            <div>
              <h3 className="font-semibold text-black mb-2">Cost Range</h3>
              <p className="text-gray-700">{restaurant.priceRange} • {restaurant.avgCost || '₹500-800 per person'}</p>
            </div>

            <div>
              <h3 className="font-semibold text-black mb-2">Parking</h3>
              <p className="text-gray-700">{restaurant.parking}</p>
            </div>

            <div>
              <h3 className="font-semibold text-black mb-2">Seating Type</h3>
              <p className="text-gray-700">{restaurant.seatingType}</p>
            </div>

            <div>
              <h3 className="font-semibold text-black mb-2">Crowd Level</h3>
              <p className="text-gray-700">{restaurant.crowdLevel}</p>
            </div>
          </div>
        </div>

        {/* Menu Section */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-6">
          <h3 className="text-xl font-bold text-black mb-4">Menu Highlights</h3>
          <div className="space-y-4">
            {menuItems.map((section, idx) => (
              <div key={idx}>
                <h4 className="font-semibold text-black mb-2">{section.category}</h4>
                <div className="flex flex-wrap gap-2">
                  {section.items.map((item, itemIdx) => (
                    <span
                      key={itemIdx}
                      className="bg-gray-100 text-gray-700 px-3 py-1 rounded-lg text-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={() => navigate('/booking', { 
            state: { 
              restaurant,
              returnPath: location.state?.returnPath || '/home',
              returnState: location.state?.returnState
            } 
          })}
          className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-colors"
        >
          Book Now
        </button>
      </div>
    </div>
  );
};

export default RestaurantDetails;

