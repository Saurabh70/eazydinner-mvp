import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { loadFromLocalStorage, generateMockData } from './utils/localStorage';
import Login from './screens/Login';
import HomeFeed from './screens/HomeFeed';
import GroupDiscovery from './screens/GroupDiscovery';
import NeedInput from './screens/NeedInput';
import Recommendations from './screens/Recommendations';
import Booking from './screens/Booking';
import BookingDetail from './screens/BookingDetail';
import PostMealReview from './screens/PostMealReview';
import Prime from './screens/Prime';
import PersonStories from './screens/PersonStories';
import GroupDetail from './screens/GroupDetail';
import RestaurantDetails from './screens/RestaurantDetails';
import RestaurantReviews from './screens/RestaurantReviews';
import MyBookings from './screens/MyBookings';

function App() {
  useEffect(() => {
    // Initialize mock data on app load
    generateMockData();
  }, []);

  const PrivateRoute = ({ children }) => {
    const userProfile = loadFromLocalStorage('user_profile');
    return userProfile ? children : <Navigate to="/" replace />;
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/home"
          element={
            <PrivateRoute>
              <HomeFeed />
            </PrivateRoute>
          }
        />
        <Route
          path="/groups"
          element={
            <PrivateRoute>
              <GroupDiscovery />
            </PrivateRoute>
          }
        />
        <Route
          path="/need-input"
          element={
            <PrivateRoute>
              <NeedInput />
            </PrivateRoute>
          }
        />
        <Route
          path="/recommendations"
          element={
            <PrivateRoute>
              <Recommendations />
            </PrivateRoute>
          }
        />
        <Route
          path="/booking"
          element={
            <PrivateRoute>
              <Booking />
            </PrivateRoute>
          }
        />
        <Route
          path="/booking/:id"
          element={
            <PrivateRoute>
              <BookingDetail />
            </PrivateRoute>
          }
        />
        <Route
          path="/review"
          element={
            <PrivateRoute>
              <PostMealReview />
            </PrivateRoute>
          }
        />
        <Route
          path="/prime"
          element={
            <PrivateRoute>
              <Prime />
            </PrivateRoute>
          }
        />
        <Route
          path="/person-stories"
          element={
            <PrivateRoute>
              <PersonStories />
            </PrivateRoute>
          }
        />
        <Route
          path="/group/:id"
          element={
            <PrivateRoute>
              <GroupDetail />
            </PrivateRoute>
          }
        />
        <Route
          path="/restaurant-details"
          element={
            <PrivateRoute>
              <RestaurantDetails />
            </PrivateRoute>
          }
        />
        <Route
          path="/restaurant-reviews"
          element={
            <PrivateRoute>
              <RestaurantReviews />
            </PrivateRoute>
          }
        />
        <Route
          path="/my-bookings"
          element={
            <PrivateRoute>
              <MyBookings />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
