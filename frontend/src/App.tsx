// App.tsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './navbar';
import Home from './Home';
import RoomDetails from './RoomDetails';
import MyBookings from './MyBooking';
import OwnerDashboard from './OwnerDashboars';
import ConnectWalletPage from './ConnectWalletPage';
import { RoomProvider } from './RoomContext';
import { BookingProvider } from './BookingContext';
import { WalletProvider } from '@/components/WalletProvider';
import AnimatedBubbles from './AnimatedBubbles';

function App() {
  return (
    <WalletProvider>
      <RoomProvider>
        <BookingProvider>
          <Router>
            <div className="min-h-screen relative">
              {/* Remove bubbles on connect page to avoid visual clash */}
              {window.location.pathname !== '/connect' && <AnimatedBubbles />}
              <Navbar />
              <Routes>
                <Route path="/" element={<Navigate to="/connect" replace />} />
                <Route path="/connect" element={<ConnectWalletPage />} />
                <Route path="/home" element={<Home />} />
                <Route path="/room/:id" element={<RoomDetails />} />
                <Route path="/my-bookings" element={<MyBookings />} />
                <Route path="/owner-dashboard" element={<OwnerDashboard />} />
              </Routes>
            </div>
          </Router>
        </BookingProvider>
      </RoomProvider>
    </WalletProvider>
  );
}

export default App;