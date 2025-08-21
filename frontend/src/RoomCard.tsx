// RoomCard.tsx
import React from 'react';
import { Link } from 'react-router-dom';

const RoomCard = ({ room }) => {
  return (
    <div className="bg-white/90 backdrop-blur rounded-2xl shadow-xl overflow-hidden room-card border border-white/50 transition-transform duration-300 group-hover:shadow-2xl">
      <div className="h-48 bg-gray-200 overflow-hidden">
        <img
          src={room.imageUrl || 'https://via.placeholder.com/300x200?text=Hotel+Room'}
          alt={room.hotel_name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800">{room.hotel_name}</h3>
        <p className="text-sm text-gray-600 mt-1">{room.location}</p>
        <div className="flex items-center mt-2">
          <span className="text-indigo-600 font-bold">{room.price_per_night} APT</span>
          <span className="text-sm text-gray-500 ml-1">per night</span>
        </div>
        <div className="mt-4 flex justify-between items-center">
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${
              room.available
                ? 'bg-green-100 text-green-800'
                : 'bg-red-100 text-red-800'
            }`}
          >
            {room.available ? 'Available' : 'Booked'}
          </span>
          <Link
            to={`/room/${room.id}`}
            className="text-indigo-600 hover:text-indigo-800 font-medium text-sm"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RoomCard;