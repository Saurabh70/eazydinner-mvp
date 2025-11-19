import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { loadFromLocalStorage } from '../utils/localStorage';

const PersonStories = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [personName, setPersonName] = useState(null);
  const [restaurants, setRestaurants] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const gradients = [
    'from-yellow-400 via-yellow-300 to-yellow-500',
    'from-blue-400 via-blue-300 to-blue-500',
    'from-green-400 via-green-300 to-green-500',
    'from-purple-400 via-purple-300 to-purple-500',
    'from-pink-400 via-pink-300 to-pink-500',
  ];

  useEffect(() => {
    if (location.state?.personName) {
      setPersonName(location.state.personName);
      const personRestaurants = loadFromLocalStorage('person_restaurants', {});
      const personData = personRestaurants[location.state.personName] || [];
      setRestaurants(personData.slice(0, 2)); // Show 2 restaurants
    } else {
      navigate('/home');
    }
  }, [location, navigate]);

  const handleAction = (restaurantName, action) => {
    const restaurantsList = loadFromLocalStorage('restaurants_list', []);
    const restaurant = restaurantsList.find(r => r.name === restaurantName);
    if (restaurant) {
      const returnPath = '/person-stories';
      const returnState = { personName };
      if (action === 'book') {
        navigate('/booking', { state: { restaurant, returnPath, returnState } });
      } else if (action === 'details') {
        navigate('/restaurant-details', { state: { restaurant, returnPath, returnState } });
      } else if (action === 'reviews') {
        navigate('/restaurant-reviews', { state: { restaurant, returnPath, returnState } });
      }
    }
  };

  if (!personName || restaurants.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  const currentRestaurant = restaurants[currentIndex];
  const gradientClass = gradients[currentIndex % gradients.length];

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate('/home')}
            className="text-white text-lg font-semibold"
          >
            ← Back
          </button>
          <h2 className="text-white text-xl font-bold">{personName}</h2>
          <div className="w-12"></div>
        </div>

        {/* Story Card */}
        <div className={`bg-gradient-to-br ${gradientClass} rounded-2xl p-6 shadow-2xl mb-4`}>
          <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6">
            <div className="flex items-start justify-between mb-2">
              <h3 className="text-2xl font-bold text-black">{currentRestaurant.name}</h3>
              <div className="inline-flex items-center gap-1 bg-primary/20 text-primary px-2 py-1 rounded-full text-xs font-semibold">
                <span>✓</span>
                <span>Verified</span>
              </div>
            </div>
            <p className="text-gray-700 mb-2">{currentRestaurant.review}</p>
            <p className="text-sm text-gray-500 mb-4">{currentRestaurant.date}</p>
            
            <div className="space-y-2">
              <button
                onClick={() => handleAction(currentRestaurant.name, 'book')}
                className="w-full bg-primary text-white py-2.5 rounded-lg font-semibold hover:bg-opacity-90 transition-colors shadow-lg"
              >
                Book Now
              </button>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => handleAction(currentRestaurant.name, 'details')}
                  className="bg-white border-2 border-primary text-primary py-2 rounded-lg font-semibold hover:bg-primary/10 transition-colors"
                >
                  Details
                </button>
                <button
                  onClick={() => handleAction(currentRestaurant.name, 'reviews')}
                  className="bg-white border-2 border-primary text-primary py-2 rounded-lg font-semibold hover:bg-primary/10 transition-colors"
                >
                  Reviews
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Dots */}
        {restaurants.length > 1 && (
          <div className="flex justify-center gap-2 mb-4">
            {restaurants.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentIndex ? 'bg-white w-8' : 'bg-gray-500 w-2'
                }`}
              />
            ))}
          </div>
        )}

        {/* Navigation Buttons */}
        {restaurants.length > 1 && (
          <div className="flex gap-4">
            <button
              onClick={() => setCurrentIndex((prev) => (prev === 0 ? restaurants.length - 1 : prev - 1))}
              className="flex-1 bg-white/20 text-white py-2 rounded-lg font-semibold hover:bg-white/30 transition-colors"
            >
              ← Previous
            </button>
            <button
              onClick={() => setCurrentIndex((prev) => (prev === restaurants.length - 1 ? 0 : prev + 1))}
              className="flex-1 bg-white/20 text-white py-2 rounded-lg font-semibold hover:bg-white/30 transition-colors"
            >
              Next →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PersonStories;

