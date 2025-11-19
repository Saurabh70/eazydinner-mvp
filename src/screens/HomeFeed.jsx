import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loadFromLocalStorage } from '../utils/localStorage';

const HomeFeed = () => {
  const [feed, setFeed] = useState([]);
  const [userGroups, setUserGroups] = useState([]);
  const [bookingsCount, setBookingsCount] = useState(0);
  const [activeTab, setActiveTab] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const feedData = loadFromLocalStorage('trust_feed_activity', []);
    const groupsData = loadFromLocalStorage('user_groups', []);
    const bookings = loadFromLocalStorage('bookings', []);
    setFeed(feedData);
    setUserGroups(groupsData);
    setBookingsCount(bookings.filter(b => b.status !== 'cancelled' && b.status !== 'paid').length);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-orange-50 to-orange-100">
      <div className="bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-10 border-b border-orange-100">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-3">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-orange-600 bg-clip-text text-transparent">EazyDiner</h1>
            <button
              onClick={() => navigate('/my-bookings')}
              className="relative bg-gradient-to-r from-primary to-orange-600 text-white px-4 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity text-sm shadow-md"
            >
              My Bookings
              {bookingsCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-white text-primary rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold shadow-md">
                  {bookingsCount}
                </span>
              )}
            </button>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('verified')}
              className="flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-all bg-gradient-to-r from-primary/10 to-orange-50 text-primary hover:from-primary/20 hover:to-orange-100 border border-primary/20"
            >
              EazyDiner Verified
            </button>
            <button
              onClick={() => setActiveTab('prime')}
              className="flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-all bg-gradient-to-r from-orange-50 to-primary/10 text-primary hover:from-orange-100 hover:to-primary/20 border border-orange-200"
            >
              EazyDiner Prime
            </button>
          </div>
        </div>
      </div>
      
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">

        {/* Popup Modal for Verified */}
        {activeTab === 'verified' && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setActiveTab('')}>
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 relative" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setActiveTab('')}
                className="absolute top-4 right-4 text-gray-400 hover:text-black transition-colors text-2xl font-bold leading-none"
              >
                ×
              </button>
              <div className="mb-4">
                <div className="inline-flex items-center gap-1 bg-gradient-to-r from-primary to-orange-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  <span>EazyDiner Verified</span>
                </div>
              </div>
              <div className="space-y-3 text-gray-700">
                <p className="text-sm leading-relaxed">
                  <strong className="text-black">What is EazyDiner Verified?</strong>
                </p>
                <p className="text-sm leading-relaxed">
                  Restaurants with the EazyDiner Verified badge have been thoroughly vetted and meet our high standards for quality, reliability, and customer service.
                </p>
                <div className="bg-gradient-to-r from-primary/10 to-orange-50 border-l-4 border-primary pl-4 py-3 rounded">
                  <p className="text-sm font-semibold text-black mb-1">Refund Guarantee</p>
                  <p className="text-sm">
                    If you don't get a table after booking at a Verified restaurant, you'll receive a <strong>full refund</strong> - no questions asked.
                  </p>
                </div>
                <ul className="text-sm space-y-2 list-disc list-inside">
                  <li>Verified quality and service standards</li>
                  <li>Guaranteed table availability</li>
                  <li>Full refund if table not provided</li>
                  <li>Trusted by thousands of diners</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Popup Modal for Prime */}
        {activeTab === 'prime' && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setActiveTab('')}>
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 relative" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setActiveTab('')}
                className="absolute top-4 right-4 text-gray-400 hover:text-black transition-colors text-2xl font-bold leading-none"
              >
                ×
              </button>
              <div className="mb-4">
                <div className="inline-flex items-center gap-1 bg-gradient-to-r from-primary to-orange-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                  <span>EazyDiner Prime Membership</span>
                </div>
              </div>
              <div className="space-y-3 text-gray-700">
                <p className="text-sm leading-relaxed">
                  <strong className="text-black">What Users Get with Prime</strong>
                </p>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-orange-500 flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xs font-bold">P</span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-black mb-1">Priority Seating</p>
                      <p className="text-sm">Priority seating at popular Jaipur spots during busy hours and weekends.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-orange-500 flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xs font-bold">G</span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-black mb-1">Guaranteed Confirmations</p>
                      <p className="text-sm">Guaranteed confirmations that don't fail even on rush days or wedding season.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-orange-500 flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xs font-bold">D</span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-black mb-1">Prime-Only Deals</p>
                      <p className="text-sm">Prime-only deals, early-hour offers, and smoother service treatment.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-orange-500 flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xs font-bold">R</span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-black mb-1">Reliable Experience</p>
                      <p className="text-sm">A more reliable, predictable dining experience than calling restaurants directly.</p>
                    </div>
                  </div>
                </div>
                <div className="bg-gradient-to-r from-primary/10 to-orange-50 border border-primary/20 rounded-lg p-4 mt-4">
                  <p className="text-xs text-gray-600">
                    <strong className="text-black">Activate Prime:</strong> Complete a booking and write a review to unlock your Prime membership benefits!
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Section 1: My People & Explore More - Instagram Stories Style */}
        <section className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg p-6 border border-orange-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-black">My People</h2>
            <button
              onClick={() => navigate('/home')}
              className="text-primary text-sm font-medium hover:underline"
            >
              Explore More
            </button>
          </div>
          
          {feed.length === 0 ? (
            <div className="text-center py-8 text-gray-500 text-sm">
              No recent activity from your contacts
            </div>
          ) : (
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
              {Array.from(new Set(feed.map(item => item.contactName))).slice(0, 5).map((contactName) => {
                return (
                  <div
                    key={contactName}
                    onClick={() => navigate('/person-stories', { state: { personName: contactName } })}
                    className="flex-shrink-0 cursor-pointer"
                  >
                    <div className="w-20 flex flex-col items-center">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary via-orange-400 to-orange-500 p-0.5 mb-2">
                        <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                          <span className="text-lg font-bold bg-gradient-to-r from-primary to-orange-600 bg-clip-text text-transparent">
                            {contactName.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                      </div>
                      <p className="text-xs text-center text-gray-700 font-medium truncate w-20">
                        {contactName.split(' ')[0]}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Section 2: My Groups & Explore More */}
        <section className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg p-6 border border-orange-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-black">My Groups</h2>
            <button
              onClick={() => navigate('/groups')}
              className="text-primary text-sm font-medium hover:underline"
            >
              Explore More
            </button>
          </div>
          
          <div className="space-y-3">
            {userGroups.length === 0 ? (
              <div className="text-center py-8 text-gray-500 text-sm">
                You haven't joined any groups yet
              </div>
            ) : (
              userGroups.slice(0, 3).map((group) => {
                const groupRestaurants = loadFromLocalStorage('group_restaurants', {});
                const restaurants = groupRestaurants[group.id] || [];
                const totalVisits = restaurants.reduce((sum, r) => sum + (r.visitCount || 0), 0);
                
                return (
                  <div
                    key={group.id}
                    onClick={() => navigate(`/group/${group.id}`)}
                    className="bg-gradient-to-br from-white to-orange-50 rounded-lg p-4 border border-orange-100 cursor-pointer hover:from-orange-50 hover:to-orange-100 transition-all shadow-sm"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h3 className="font-semibold text-black text-sm mb-1">{group.name}</h3>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded">
                            {group.type === 'society' ? 'Society' : group.type === 'college' ? 'College' : 'Theme'}
                          </span>
                          <span className="text-xs text-gray-500">{group.members} members</span>
                        </div>
                        {restaurants.length > 0 && (
                          <div className="text-xs text-gray-600">
                            {restaurants.length} restaurant{restaurants.length > 1 ? 's' : ''} visited • {totalVisits} total visits
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>

        {/* Section 3: Book Now */}
        <section className="bg-gradient-to-br from-primary via-orange-500 to-orange-600 rounded-xl shadow-xl p-6 text-white">
          <h2 className="text-2xl font-bold mb-2">Book Now</h2>
          <p className="text-orange-100 mb-6 text-sm">
            Find the perfect restaurant for your next meal
          </p>
          <button
            onClick={() => navigate('/need-input')}
            className="w-full bg-white text-primary py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-md"
          >
            Start Booking
          </button>
        </section>
      </div>
    </div>
  );
};

export default HomeFeed;

