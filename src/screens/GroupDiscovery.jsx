import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loadFromLocalStorage, saveToLocalStorage } from '../utils/localStorage';

const GroupDiscovery = () => {
  const [groups, setGroups] = useState([]);
  const [userGroups, setUserGroups] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const allGroups = loadFromLocalStorage('groups_list', []);
    const joinedGroups = loadFromLocalStorage('user_groups', []);
    setGroups(allGroups);
    setUserGroups(joinedGroups.map((g) => g.id));
  }, []);

  const handleJoinLeave = (groupId) => {
    const updatedUserGroups = loadFromLocalStorage('user_groups', []);
    const isJoined = userGroups.includes(groupId);

    if (isJoined) {
      const filtered = updatedUserGroups.filter((g) => g.id !== groupId);
      saveToLocalStorage('user_groups', filtered);
      setUserGroups(filtered.map((g) => g.id));
    } else {
      const group = groups.find((g) => g.id === groupId);
      updatedUserGroups.push(group);
      saveToLocalStorage('user_groups', updatedUserGroups);
      setUserGroups([...userGroups, groupId]);
    }
  };

  const getTypeLabel = (type) => {
    const labels = {
      society: 'Society',
      college: 'College',
      theme: 'Theme',
    };
    return labels[type] || type;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-4">
          <button
            onClick={() => navigate('/home')}
            className="text-primary font-semibold"
          >
            ← Back
          </button>
          <h1 className="text-2xl font-bold text-primary">Group Discovery</h1>
        </div>
      </div>
      
      <div className="max-w-2xl mx-auto px-4 py-6">
        <div className="space-y-4">
          {groups.map((group) => {
            const isJoined = userGroups.includes(group.id);
            const groupRestaurants = loadFromLocalStorage('group_restaurants', {});
            const restaurants = groupRestaurants[group.id] || [];
            const totalVisits = restaurants.reduce((sum, r) => sum + (r.visitCount || 0), 0);
            
            return (
              <div
                key={group.id}
                className="bg-white rounded-xl shadow-sm p-6 border border-gray-100"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-black text-lg">{group.name}</h3>
                    <div className="flex items-center gap-2 mt-2 mb-2">
                      <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                        {getTypeLabel(group.type)}
                      </span>
                      <span className="text-xs text-gray-500">
                        {group.members} members
                      </span>
                    </div>
                    {isJoined && restaurants.length > 0 && (
                      <div className="text-xs text-gray-600 mb-2">
                        {restaurants.length} restaurant{restaurants.length > 1 ? 's' : ''} visited by members • {totalVisits} total visits
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  {isJoined ? (
                    <>
                      <button
                        onClick={() => navigate(`/group/${group.id}`)}
                        className="flex-1 bg-primary text-white py-2 rounded-lg font-semibold hover:bg-opacity-90 transition-colors"
                      >
                        View Restaurants
                      </button>
                      <button
                        onClick={() => handleJoinLeave(group.id)}
                        className="px-4 bg-gray-100 text-gray-700 py-2 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
                      >
                        Leave
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() => handleJoinLeave(group.id)}
                      className="w-full bg-primary text-white py-2 rounded-lg font-semibold hover:bg-opacity-90 transition-colors"
                    >
                      Join
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default GroupDiscovery;

