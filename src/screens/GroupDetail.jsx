import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { loadFromLocalStorage } from '../utils/localStorage';

const GroupDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [group, setGroup] = useState(null);
  const [restaurants, setRestaurants] = useState([]);

  const gradients = [
    'from-yellow-400 via-yellow-300 to-yellow-500',
    'from-blue-400 via-blue-300 to-blue-500',
    'from-green-400 via-green-300 to-green-500',
    'from-purple-400 via-purple-300 to-purple-500',
    'from-pink-400 via-pink-300 to-pink-500',
  ];

  useEffect(() => {
    const groups = loadFromLocalStorage('groups_list', []);
    const userGroups = loadFromLocalStorage('user_groups', []);
    const foundGroup = groups.find(g => g.id === parseInt(id));
    const isJoined = userGroups.some(g => g.id === parseInt(id));

    if (foundGroup && isJoined) {
      setGroup(foundGroup);
      const groupRestaurants = loadFromLocalStorage('group_restaurants', {});
      const groupData = groupRestaurants[foundGroup.id] || [];
      setRestaurants(groupData);
    } else {
      navigate('/groups');
    }
  }, [id, navigate]);

  const handleAction = (restaurant, action) => {
    const restaurantsList = loadFromLocalStorage('restaurants_list', []);
    const fullRestaurant = restaurantsList.find(r => r.id === restaurant.restaurantId);
    if (fullRestaurant) {
      const returnPath = `/group/${group.id}`;
      if (action === 'book') {
        navigate('/booking', { state: { restaurant: fullRestaurant, returnPath } });
      } else if (action === 'details') {
        navigate('/restaurant-details', { state: { restaurant: fullRestaurant, returnPath } });
      } else if (action === 'reviews') {
        navigate('/restaurant-reviews', { state: { restaurant: fullRestaurant, returnPath } });
      }
    }
  };

  if (!group) {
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
            onClick={() => navigate('/groups')}
            className="text-primary font-semibold"
          >
            ← Back
          </button>
          <h1 className="text-2xl font-bold text-primary">{group.name}</h1>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Group Info */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
              {group.type === 'society' ? 'Society' : group.type === 'college' ? 'College' : 'Theme'}
            </span>
            <span className="text-sm text-gray-500">{group.members} members</span>
          </div>
        </div>

        {/* Restaurants */}
        <div className="space-y-4">
          {restaurants.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              No restaurant visits from group members yet
            </div>
          ) : (
            restaurants.map((restaurant, index) => {
              const gradientClass = gradients[index % gradients.length];
              return (
                <div
                  key={restaurant.restaurantId}
                  className={`bg-gradient-to-br ${gradientClass} rounded-xl p-6 shadow-lg`}
                >
                  <div className="bg-white/95 backdrop-blur-sm rounded-lg p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-1">
                          <h3 className="text-2xl font-bold text-black">{restaurant.restaurantName}</h3>
                          <div className="inline-flex items-center gap-1 bg-primary/20 text-primary px-2 py-1 rounded-full text-xs font-semibold">
                            <span>✓</span>
                            <span>Verified</span>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600">{restaurant.visitCount} people visited</p>
                      </div>
                    </div>

                    {/* Recent Visits */}
                    {restaurant.recentVisits && restaurant.recentVisits.length > 0 && (
                      <div className="mb-4">
                        <h4 className="text-sm font-semibold text-black mb-2">Recent Visits:</h4>
                        <div className="space-y-2">
                          {restaurant.recentVisits.map((visit, idx) => (
                            <div key={idx} className="bg-gray-50 rounded-lg p-3">
                              <div className="flex items-start justify-between mb-1">
                                <span className="font-semibold text-sm text-black">{visit.person}</span>
                                <span className="text-xs text-gray-500">{visit.date}</span>
                              </div>
                              <p className="text-sm text-gray-700">{visit.review}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="space-y-2">
                      <button
                        onClick={() => handleAction(restaurant, 'book')}
                        className="w-full bg-primary text-white py-2.5 rounded-lg font-semibold hover:bg-opacity-90 transition-colors shadow-md"
                      >
                        Book Now
                      </button>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => handleAction(restaurant, 'details')}
                          className="bg-white border-2 border-primary text-primary py-2 rounded-lg font-semibold hover:bg-primary/10 transition-colors"
                        >
                          Details
                        </button>
                        <button
                          onClick={() => handleAction(restaurant, 'reviews')}
                          className="bg-white border-2 border-primary text-primary py-2 rounded-lg font-semibold hover:bg-primary/10 transition-colors"
                        >
                          Reviews
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default GroupDetail;

