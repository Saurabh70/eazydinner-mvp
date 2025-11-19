import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { loadFromLocalStorage } from '../utils/localStorage';

const RestaurantReviews = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [restaurant, setRestaurant] = useState(null);
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    if (location.state?.restaurant) {
      setRestaurant(location.state.restaurant);
      // Get reviews from trust feed and reviews
      const feed = loadFromLocalStorage('trust_feed_activity', []);
      const allReviews = loadFromLocalStorage('reviews', []);
      const restaurantReviews = feed.filter(item => item.restaurant === location.state.restaurant.name);
      setReviews(restaurantReviews);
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
          <h1 className="text-2xl font-bold text-primary">Reviews</h1>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-6">
          <h2 className="text-2xl font-bold text-black mb-2">{restaurant.name}</h2>
          <p className="text-gray-600">{reviews.length} review{reviews.length !== 1 ? 's' : ''}</p>
        </div>

        <div className="space-y-4">
          {reviews.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              No reviews yet for this restaurant
            </div>
          ) : (
            reviews.map((review, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-black">{review.contactName}</h3>
                    <p className="text-sm text-gray-500">{review.date}</p>
                  </div>
                </div>
                <p className="text-gray-700">{review.review}</p>
              </div>
            ))
          )}
        </div>

        <button
          onClick={() => navigate('/booking', { 
            state: { 
              restaurant,
              returnPath: location.state?.returnPath || '/home',
              returnState: location.state?.returnState
            } 
          })}
          className="w-full mt-6 bg-primary text-white py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-colors"
        >
          Book Now
        </button>
      </div>
    </div>
  );
};

export default RestaurantReviews;

