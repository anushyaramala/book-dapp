// RoomDetails.tsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useWallet } from '@aptos-labs/wallet-adapter-react';
import { useRoom } from './RoomContext';
import type { Room } from './RoomContext';
import { useBooking } from './BookingContext';

const RoomDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { account } = useWallet();
  const { getRoom } = useRoom();
  const { bookRoom } = useBooking();
  const [room, setRoom] = useState<Room | null>(null);
  const [checkInDate, setCheckInDate] = useState<Date | null>(null);
  const [checkOutDate, setCheckOutDate] = useState<Date | null>(null);
  const [bookingStatus, setBookingStatus] = useState('');
  const [isBooking, setIsBooking] = useState(false);

  useEffect(() => {
    const fetchRoom = async () => {
      const roomData = await getRoom(parseInt(id as string));
      setRoom(roomData ?? null);
    };
    
    fetchRoom();
  }, [id]);

  const handleBookRoom = async () => {
    if (!account) {
      alert('Please connect your wallet first');
      return;
    }
    
    if (!checkInDate || !checkOutDate) {
      alert('Please select check-in and check-out dates');
      return;
    }
    
    setIsBooking(true);
    setBookingStatus('Booking in progress...');
    
    try {
      // Simulate transaction
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // In a real implementation, you would call the smart contract here
      await bookRoom(
        parseInt(id as string),
        checkInDate.getTime(),
        checkOutDate.getTime(),
        room!.price_per_night
      );
      
      setBookingStatus('Booking successful!');
      setTimeout(() => {
        navigate('/my-bookings');
      }, 1500);
    } catch (error) {
      console.error('Booking error:', error);
      setBookingStatus('Booking failed. Please try again.');
    } finally {
      setIsBooking(false);
    }
  };

  if (!room) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
        </div>
      </div>
    );
  }

  const nights = checkInDate && checkOutDate 
    ? Math.ceil((checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24))
    : 0;
  const totalPrice = nights * (room?.price_per_night ?? 0);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Room Image and Details */}
        <div>
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="h-64 bg-gray-200 overflow-hidden">
              <img
                src={room.imageUrl || 'https://via.placeholder.com/600x400?text=Hotel+Room'}
                alt={room.hotel_name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <h1 className="text-2xl font-bold text-gray-900">{room.hotel_name}</h1>
              <p className="text-gray-600 mt-2">{room.location}</p>
              
              <div className="mt-4 flex items-center">
                <span className="text-indigo-600 font-bold text-xl">{room.price_per_night} APT</span>
                <span className="text-sm text-gray-500 ml-1">per night</span>
              </div>
              
              <div className="mt-4">
                <h2 className="text-lg font-semibold text-gray-800">Description</h2>
                <p className="text-gray-600 mt-2">
                  {room.description || 'A comfortable room with all necessary amenities for a pleasant stay.'}
                </p>
              </div>
              
              <div className="mt-4">
                <h2 className="text-lg font-semibold text-gray-800">Amenities</h2>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {room.amenities && room.amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center">
                      <span className="text-green-500 mr-2">✓</span>
                      <span className="text-gray-600">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Booking Form */}
        <div>
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Book This Room</h2>
            
            <div className="booking-calendar mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Check-in Date
              </label>
              <input
                type="date"
                className="w-full border border-gray-300 rounded-md py-2 px-3"
                min={new Date().toISOString().split('T')[0]}
                value={checkInDate ? checkInDate.toISOString().split('T')[0] : ''}
                onChange={(e) => setCheckInDate(e.target.value ? new Date(e.target.value) : null)}
              />
            </div>
            
            <div className="booking-calendar mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Check-out Date
              </label>
              <input
                type="date"
                className="w-full border border-gray-300 rounded-md py-2 px-3"
                min={(checkInDate || new Date()).toISOString().split('T')[0]}
                value={checkOutDate ? checkOutDate.toISOString().split('T')[0] : ''}
                onChange={(e) => setCheckOutDate(e.target.value ? new Date(e.target.value) : null)}
              />
            </div>
            
            {nights > 0 && (
              <div className="bg-gray-50 p-4 rounded-lg mb-4">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">{room.price_per_night} APT × {nights} nights</span>
                  <span className="text-gray-900">{room.price_per_night * nights} APT</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2 border-t border-gray-200">
                  <span>Total</span>
                  <span>{totalPrice} APT</span>
                </div>
              </div>
            )}
            
            <button
              onClick={handleBookRoom}
              disabled={isBooking || !account || !checkInDate || !checkOutDate}
              className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white py-3 px-4 rounded-md text-sm font-medium"
            >
              {isBooking ? 'Processing...' : 'Book Now'}
            </button>
            
            {bookingStatus && (
              <div className={`mt-4 p-3 rounded-md text-center ${
                bookingStatus.includes('successful') 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-blue-100 text-blue-800'
              }`}>
                {bookingStatus}
              </div>
            )}
            
            {!account && (
              <div className="mt-4 p-3 bg-yellow-100 text-yellow-800 rounded-md text-center">
                Please connect your wallet to book this room
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomDetails;