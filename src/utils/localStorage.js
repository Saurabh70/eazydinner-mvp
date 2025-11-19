// Utility functions for localStorage operations

export const loadFromLocalStorage = (key, defaultValue = null) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error loading ${key} from localStorage:`, error);
    return defaultValue;
  }
};

export const saveToLocalStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Error saving ${key} to localStorage:`, error);
    return false;
  }
};

export const generateMockData = () => {
  // Only generate if data doesn't exist
  if (!loadFromLocalStorage('contacts_mock')) {
    const contacts = [
      { id: 1, name: 'Rahul Sharma', phone: '+91 98765 43210' },
      { id: 2, name: 'Priya Patel', phone: '+91 98765 43211' },
      { id: 3, name: 'Amit Kumar', phone: '+91 98765 43212' },
      { id: 4, name: 'Sneha Singh', phone: '+91 98765 43213' },
      { id: 5, name: 'Vikram Mehta', phone: '+91 98765 43214' },
    ];
    saveToLocalStorage('contacts_mock', contacts);
  }

  if (!loadFromLocalStorage('groups_list')) {
    const groups = [
      { id: 1, name: 'Jaipur Foodies Society', type: 'society', members: 250 },
      { id: 2, name: 'MNIT Alumni Dining', type: 'college', members: 180 },
      { id: 3, name: 'Vegetarian Food Lovers', type: 'theme', members: 320 },
      { id: 4, name: 'Fine Dining Enthusiasts', type: 'theme', members: 150 },
      { id: 5, name: 'Family Restaurants Group', type: 'society', members: 200 },
    ];
    saveToLocalStorage('groups_list', groups);
  }

  if (!loadFromLocalStorage('restaurants_list')) {
    const restaurants = [
      {
        id: 1,
        name: 'Spice Court',
        priceRange: '₹₹',
        crowdLevel: 'Moderate',
        parking: 'Available',
        seatingType: 'Indoor & Outdoor',
        reliabilityScore: 95,
        verified: true,
        avgWaitTime: '15-20 minutes',
        avgCost: '₹500-800 per person',
      },
      {
        id: 2,
        name: 'The Royal Rajputana',
        priceRange: '₹₹₹',
        crowdLevel: 'High',
        parking: 'Valet',
        seatingType: 'Indoor',
        reliabilityScore: 98,
        verified: true,
        avgWaitTime: '20-25 minutes',
        avgCost: '₹1000-1500 per person',
      },
      {
        id: 3,
        name: 'Chokhi Dhani Express',
        priceRange: '₹',
        crowdLevel: 'Low',
        parking: 'Available',
        seatingType: 'Outdoor',
        reliabilityScore: 92,
        verified: true,
        avgWaitTime: '10-15 minutes',
        avgCost: '₹300-500 per person',
      },
    ];
    saveToLocalStorage('restaurants_list', restaurants);
  }

  if (!loadFromLocalStorage('trust_feed_activity')) {
    const feed = [
      {
        id: 1,
        contactName: 'Rahul Sharma',
        restaurant: 'Spice Court',
        review: 'Great food and service! Highly recommended.',
        date: '2024-01-15',
      },
      {
        id: 2,
        contactName: 'Priya Patel',
        restaurant: 'The Royal Rajputana',
        review: 'Amazing ambiance and authentic Rajasthani cuisine.',
        date: '2024-01-14',
      },
      {
        id: 3,
        contactName: 'Amit Kumar',
        restaurant: 'Chokhi Dhani Express',
        review: 'Good value for money, family-friendly.',
        date: '2024-01-13',
      },
    ];
    saveToLocalStorage('trust_feed_activity', feed);
  }

  // Store person restaurants mapping for stories
  if (!loadFromLocalStorage('person_restaurants')) {
    const personRestaurants = {
      'Rahul Sharma': [
        { name: 'Spice Court', review: 'Great food and service! Highly recommended.', date: '2024-01-15' },
        { name: 'The Royal Rajputana', review: 'Loved the traditional decor!', date: '2024-01-10' },
      ],
      'Priya Patel': [
        { name: 'The Royal Rajputana', review: 'Amazing ambiance and authentic Rajasthani cuisine.', date: '2024-01-14' },
        { name: 'Chokhi Dhani Express', review: 'Perfect for family outings!', date: '2024-01-08' },
      ],
      'Amit Kumar': [
        { name: 'Chokhi Dhani Express', review: 'Good value for money, family-friendly.', date: '2024-01-13' },
        { name: 'Spice Court', review: 'Quick service and delicious food!', date: '2024-01-05' },
      ],
    };
    saveToLocalStorage('person_restaurants', personRestaurants);
  }

  // Store group restaurant visits
  if (!loadFromLocalStorage('group_restaurants')) {
    const groupRestaurants = {
      1: [ // Jaipur Foodies Society
        { restaurantId: 1, restaurantName: 'Spice Court', visitCount: 45, recentVisits: [
          { person: 'Rahul Sharma', date: '2024-01-15', review: 'Great food!' },
          { person: 'Sneha Singh', date: '2024-01-12', review: 'Amazing experience!' },
        ]},
        { restaurantId: 2, restaurantName: 'The Royal Rajputana', visitCount: 32, recentVisits: [
          { person: 'Priya Patel', date: '2024-01-14', review: 'Loved it!' },
          { person: 'Vikram Mehta', date: '2024-01-10', review: 'Excellent service!' },
        ]},
      ],
      2: [ // MNIT Alumni Dining
        { restaurantId: 2, restaurantName: 'The Royal Rajputana', visitCount: 28, recentVisits: [
          { person: 'Amit Kumar', date: '2024-01-11', review: 'Nostalgic experience!' },
        ]},
        { restaurantId: 3, restaurantName: 'Chokhi Dhani Express', visitCount: 35, recentVisits: [
          { person: 'Rahul Sharma', date: '2024-01-09', review: 'Great memories!' },
        ]},
      ],
    };
    saveToLocalStorage('group_restaurants', groupRestaurants);
  }

  if (!loadFromLocalStorage('user_groups')) {
    saveToLocalStorage('user_groups', []);
  }

  if (!loadFromLocalStorage('bookings')) {
    saveToLocalStorage('bookings', []);
  }

  if (!loadFromLocalStorage('reviews')) {
    saveToLocalStorage('reviews', []);
  }

  if (!loadFromLocalStorage('prime_status')) {
    saveToLocalStorage('prime_status', false);
  }
};

export const createBooking = (restaurantId, restaurantName, timing) => {
  const bookings = loadFromLocalStorage('bookings', []);
  const newBooking = {
    id: Date.now().toString(),
    restaurantId,
    restaurantName,
    timing,
    status: 'confirmed',
    createdAt: new Date().toISOString(),
  };
  bookings.push(newBooking);
  saveToLocalStorage('bookings', bookings);
  return newBooking;
};

export const completeBooking = (bookingId) => {
  const bookings = loadFromLocalStorage('bookings', []);
  const updatedBookings = bookings.map((booking) =>
    booking.id === bookingId ? { ...booking, status: 'completed' } : booking
  );
  saveToLocalStorage('bookings', updatedBookings);
  return updatedBookings.find((b) => b.id === bookingId);
};

export const saveReview = (bookingId, reviewText) => {
  const reviews = loadFromLocalStorage('reviews', []);
  const newReview = {
    id: Date.now().toString(),
    bookingId,
    review: reviewText,
    createdAt: new Date().toISOString(),
  };
  reviews.push(newReview);
  saveToLocalStorage('reviews', reviews);
  return newReview;
};

export const activatePrime = () => {
  saveToLocalStorage('prime_status', true);
  return true;
};

