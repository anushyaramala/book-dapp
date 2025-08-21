// RoomContext.tsx
import React, { createContext, useContext, useState } from 'react';

export type Room = {
  id: number;
  owner: string;
  hotel_name: string;
  location: string;
  price_per_night: number;
  available: boolean;
  description?: string;
  amenities?: string[];
  imageUrl?: string;
};

type RoomContextValue = {
  rooms: Room[];
  loading: boolean;
  earnings: { total: number; available: number; bookings: number };
  fetchRooms: () => Promise<void>;
  fetchOwnerRooms: (ownerAddress: string) => Promise<void>;
  getRoom: (id: number) => Promise<Room | undefined>;
  addRoom: (roomData: Omit<Room, 'id' | 'owner' | 'available'>) => Promise<void>;
  updateRoom: (id: number, roomData: Partial<Room>) => Promise<void>;
};

const RoomContext = createContext<RoomContextValue | undefined>(undefined);

export const useRoom = () => {
  const context = useContext(RoomContext);
  if (!context) {
    throw new Error('useRoom must be used within a RoomProvider');
  }
  return context;
};

// Mock data for demonstration
const mockRooms: Room[] = [
  {
    id: 1,
    owner: '0x123',
    hotel_name: 'Grand Hotel',
    location: 'Andhra Pradesh',
    price_per_night: 150,
    available: true,
    description: 'A luxurious hotel in the heart of Manhattan',
    amenities: ['WiFi', 'Parking', 'Breakfast', 'Pool'],
    imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    owner: '0x123',
    hotel_name: 'Beach Resort',
    location: 'Andhra Pradesh',
    price_per_night: 200,
    available: true,
    description: 'A beautiful beachfront property with ocean views',
    amenities: ['WiFi', 'Pool', 'Spa', 'Restaurant'],
    imageUrl: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    owner: '0x456',
    hotel_name: 'Mountain Lodge',
    location: 'Andhra Pradesh',
    price_per_night: 180,
    available: false,
    description: 'A cozy lodge with stunning mountain views',
    amenities: ['WiFi', 'Fireplace', 'Breakfast', 'Hiking'],
    imageUrl: 'https://images.unsplash.com/photo-1586375300773-8384e3e4916f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }
];

export const RoomProvider = ({ children }: { children: React.ReactNode }) => {
  const [rooms, setRooms] = useState<Room[]>(mockRooms);
  const [loading, setLoading] = useState(false);
  const [earnings] = useState({
    total: 2450,
    available: 1200,
    bookings: 18
  });

  const fetchRooms = async () => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setLoading(false);
  };

  const fetchOwnerRooms = async (ownerAddress: string) => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setLoading(false);
  };

  const getRoom = async (id: number) => {
    return rooms.find(room => room.id === id);
  };

  const addRoom = async (roomData: Omit<Room, 'id' | 'owner' | 'available'>) => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    const newRoom: Room = {
      id: Math.max(...rooms.map(r => r.id)) + 1,
      owner: '0x123', // This would come from the connected wallet
      available: true,
      ...roomData
    };
    setRooms([...rooms, newRoom]);
    setLoading(false);
  };

  const updateRoom = async (id: number, roomData: Partial<Room>) => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setRooms(rooms.map(room => 
      room.id === id ? { ...room, ...roomData } : room
    ));
    setLoading(false);
  };

  const value = {
    rooms,
    loading,
    earnings,
    fetchRooms,
    fetchOwnerRooms,
    getRoom,
    addRoom,
    updateRoom
  };

  return (
    <RoomContext.Provider value={value}>
      {children}
    </RoomContext.Provider>
  );
};