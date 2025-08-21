// BookingContext.tsx
import React, { createContext, useContext, useState } from 'react';

export type Booking = {
  id: number;
  room_id: number;
  customer: string;
  check_in: number;
  check_out: number;
  status: 'Confirmed' | 'Cancelled' | 'Completed';
  total_price: number;
  nights: number;
  room: {
    id: number;
    hotel_name: string;
    location: string;
    price_per_night: number;
    imageUrl?: string;
  };
};

type BookingContextValue = {
  bookings: Booking[];
  loading: boolean;
  fetchBookings: (customerAddress: string) => Promise<void>;
  bookRoom: (roomId: number, checkIn: number, checkOut: number, pricePerNight: number) => Promise<number>;
  cancelBooking: (bookingId: number) => Promise<void>;
};

const BookingContext = createContext<BookingContextValue | undefined>(undefined);

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};

// Mock data for demonstration
const mockBookings: Booking[] = [
  {
    id: 1,
    room_id: 1,
    customer: '0x789',
    check_in: Date.now() + 5 * 24 * 60 * 60 * 1000,
    check_out: Date.now() + 8 * 24 * 60 * 60 * 1000,
    status: 'Confirmed',
    total_price: 450,
    nights: 3,
    room: {
      id: 1,
      hotel_name: 'Grand Hotel',
      location: 'New York, NY',
      price_per_night: 150,
      imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    }
  },
  {
    id: 2,
    room_id: 2,
    customer: '0x789',
    check_in: Date.now() - 10 * 24 * 60 * 60 * 1000,
    check_out: Date.now() - 7 * 24 * 60 * 60 * 1000,
    status: 'Completed',
    total_price: 600,
    nights: 3,
    room: {
      id: 2,
      hotel_name: 'Beach Resort',
      location: 'Miami, FL',
      price_per_night: 200,
      imageUrl: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    }
  }
];

export const BookingProvider = ({ children }: { children: React.ReactNode }) => {
  const [bookings, setBookings] = useState<Booking[]>(mockBookings);
  const [loading, setLoading] = useState(false);

  const fetchBookings = async (customerAddress: string) => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setLoading(false);
  };

  const bookRoom = async (roomId: number, checkIn: number, checkOut: number, pricePerNight: number) => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
    const totalPrice = nights * pricePerNight;
    
    // In a real implementation, this would come from the smart contract
    const room = mockRooms.find(r => r.id === roomId)!;
    
    const newBooking: Booking = {
      id: Math.max(...bookings.map(b => b.id)) + 1,
      room_id: roomId,
      customer: '0x789', // This would come from the connected wallet
      check_in: checkIn,
      check_out: checkOut,
      status: 'Confirmed',
      total_price: totalPrice,
      nights: nights,
      room: room
    };
    
    setBookings([...bookings, newBooking]);
    setLoading(false);
    return newBooking.id;
  };

  const cancelBooking = async (bookingId: number) => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setBookings(bookings.map(booking => 
      booking.id === bookingId ? { ...booking, status: 'Cancelled' } : booking
    ));
    setLoading(false);
  };

  const value = {
    bookings,
    loading,
    fetchBookings,
    bookRoom,
    cancelBooking
  };

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
};

// Import mockRooms from RoomContext or define locally
const mockRooms = [
  {
    id: 1,
    hotel_name: 'Grand Hotel',
    location: 'New York, NY',
    price_per_night: 150,
    imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    hotel_name: 'Beach Resort',
    location: 'Miami, FL',
    price_per_night: 200,
    imageUrl: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }
];