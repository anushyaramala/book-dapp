// Home.tsx
import { useState, useEffect } from 'react';
import { useWallet } from '@aptos-labs/wallet-adapter-react';
import RoomCard from './RoomCard';
import { useRoom } from './RoomContext';
import type { Room } from './RoomContext';

const Home = () => {
  const { connected } = useWallet();
  const { rooms, loading, fetchRooms } = useRoom();
  const [searchTerm, setSearchTerm] = useState('');
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [filteredRooms, setFilteredRooms] = useState<Room[]>([]);

  useEffect(() => {
    fetchRooms();
  }, []);

  useEffect(() => {
    let result = rooms;
    
    // Apply search filter
    if (searchTerm) {
      result = result.filter(room => 
        room.hotel_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        room.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Apply price filter
    result = result.filter(room => 
      room.price_per_night >= priceRange[0] && 
      room.price_per_night <= priceRange[1]
    );
    
    setFilteredRooms(result);
  }, [rooms, searchTerm, priceRange]);

  return (
    <div className="relative max-w-7xl mx-auto px-4 py-8 z-[1]">
      <div className="mb-8">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900">Find Your Perfect Stay</h1>
        <p className="text-gray-700 mt-2">Book rooms securely on the Aptos blockchain</p>
      </div>

      {/* Search and Filters */}
      <div className="bg-white/80 backdrop-blur p-6 rounded-2xl shadow-xl mb-8 border border-white/50">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label htmlFor="search" className="block text-sm font-medium text-gray-700">
              Search
            </label>
            <input
              type="text"
              id="search"
              placeholder="Search by hotel or location"
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="price" className="block text-sm font-medium text-gray-700">
              Price Range: {priceRange[0]} - {priceRange[1]} APT
            </label>
            <div className="flex space-x-2 items-center mt-1">
              <input
                type="range"
                id="price"
                min="0"
                max="1000"
                step="10"
                className="w-full"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
              />
            </div>
          </div>
          <div className="flex items-end">
            <button
              onClick={() => {
                setSearchTerm('');
                setPriceRange([0, 1000]);
              }}
              className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 px-4 rounded-md"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Rooms Grid */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
        </div>
      ) : (
        <>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Available Rooms ({filteredRooms.length})
          </h2>
          
          {filteredRooms.length === 0 ? (
            <div className="bg-white/80 backdrop-blur rounded-2xl shadow-md p-8 text-center border border-white/50">
              <p className="text-gray-600">No rooms found matching your criteria.</p>
              {!connected && (
                <p className="text-gray-600 mt-2">
                  Connect your wallet to see all available rooms.
                </p>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRooms.map((room) => (
                <div key={room.id} className="[transform-style:preserve-3d] group perspective">
                  <div className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-x-3 group-hover:rotate-y-1">
                    <RoomCard room={room} />
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 -mt-2 h-2 bg-gradient-to-r from-purple-500/40 via-pink-500/40 to-blue-500/40 blur rounded-full" />
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Home;