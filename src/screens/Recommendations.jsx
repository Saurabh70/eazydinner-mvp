import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { loadFromLocalStorage } from '../utils/localStorage';

const Recommendations = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [restaurants] = useState(() => loadFromLocalStorage('restaurants_list', []));
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    // Generate 3 recommendations based on available restaurants
    if (restaurants.length > 0) {
      const feed = loadFromLocalStorage('trust_feed_activity', []);
      const shuffled = [...restaurants].sort(() => 0.5 - Math.random());
      
      // Get contact reviews for each restaurant
      const getContactReviews = (restaurantName) => {
        return feed.filter((item) => item.restaurant === restaurantName);
      };
      
      setRecommendations([
        {
          type: 'Best Fit',
          restaurant: shuffled[0] || restaurants[0],
          contactReviews: getContactReviews((shuffled[0] || restaurants[0]).name),
        },
        {
          type: 'Trusted by Your Circle',
          restaurant: shuffled[1] || restaurants[0],
          contactReviews: getContactReviews((shuffled[1] || restaurants[0]).name),
        },
        {
          type: 'Verified & Reliable',
          restaurant: shuffled[2] || restaurants[0],
          contactReviews: getContactReviews((shuffled[2] || restaurants[0]).name),
        },
      ]);
    }
  }, [restaurants]);

  const handleAction = (restaurant, action) => {
    const returnPath = '/recommendations';
    if (action === 'book') {
      navigate('/booking', { state: { restaurant, returnPath } });
    } else if (action === 'details') {
      navigate('/restaurant-details', { state: { restaurant, returnPath } });
    } else if (action === 'reviews') {
      navigate('/restaurant-reviews', { state: { restaurant, returnPath } });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-4">
          <button
            onClick={() => navigate('/need-input')}
            className="text-primary font-semibold"
          >
            ← Back
          </button>
          <h1 className="text-2xl font-bold text-primary">Recommendations</h1>
        </div>
      </div>
      
      <div className="max-w-2xl mx-auto px-4 py-6">
        {location.state?.query && (
          <p className="text-gray-600 mb-6">
            Results for: <span className="font-semibold">{location.state.query}</span>
          </p>
        )}
        
        <div className="space-y-6">
          {recommendations.map((rec, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
            >
              <div className="mb-4">
                <h3 className="text-lg font-bold text-primary mb-2">{rec.type}</h3>
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-xl font-semibold text-black">{rec.restaurant.name}</h4>
                  <div className="flex flex-col items-end gap-1">
                    <div className="inline-flex items-center gap-1 bg-primary/20 text-primary px-2 py-1 rounded-full text-xs font-semibold">
                      <span>✓</span>
                      <span>EazyDiner Verified</span>
                    </div>
                    <span className="text-xs text-gray-500 text-right max-w-[120px]">
                      Refund if no table
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-2 mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Price Range:</span>
                  <span className="font-semibold text-black">{rec.restaurant.priceRange}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Crowd Level:</span>
                  <span className="font-semibold text-black">{rec.restaurant.crowdLevel}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Parking:</span>
                  <span className="font-semibold text-black">{rec.restaurant.parking}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Seating:</span>
                  <span className="font-semibold text-black">{rec.restaurant.seatingType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Reliability Score:</span>
                  <span className="font-semibold text-primary">{rec.restaurant.reliabilityScore}%</span>
                </div>
              </div>
              
              {rec.contactReviews && rec.contactReviews.length > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <h5 className="text-sm font-semibold text-black mb-2">Contact Reviews:</h5>
                  <div className="space-y-2">
                    {rec.contactReviews.slice(0, 2).map((review, idx) => (
                      <div key={idx} className="text-sm">
                        <span className="font-semibold text-gray-700">{review.contactName}:</span>
                        <span className="text-gray-600 ml-2">"{review.review}"</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              <div className="space-y-2">
                <button
                  onClick={() => handleAction(rec.restaurant, 'book')}
                  className="w-full bg-primary text-white py-2.5 rounded-lg font-semibold hover:bg-opacity-90 transition-colors"
                >
                  Book Now
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleAction(rec.restaurant, 'details')}
                    className="bg-white border-2 border-primary text-primary py-2 rounded-lg font-semibold hover:bg-primary/10 transition-colors"
                  >
                    Details
                  </button>
                  <button
                    onClick={() => handleAction(rec.restaurant, 'reviews')}
                    className="bg-white border-2 border-primary text-primary py-2 rounded-lg font-semibold hover:bg-primary/10 transition-colors"
                  >
                    Reviews
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Recommendations;

