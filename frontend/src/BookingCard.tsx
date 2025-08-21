// BookingCard.tsx
import { } from 'react';
import { useBooking } from './BookingContext';
import type { Booking } from './BookingContext';

const BookingCard = ({ booking }: { booking: Booking }) => {
  const { cancelBooking } = useBooking();
  
  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString();
  };
  
  const getStatusColor = (status: Booking['status']) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-green-100 text-green-800';
      case 'Cancelled':
        return 'bg-red-100 text-red-800';
      case 'Completed':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  
  const handleCancel = async () => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      await cancelBooking(booking.id);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-800">{booking.room.hotel_name}</h3>
          <p className="text-sm text-gray-600">{booking.room.location}</p>
          
          <div className="mt-2 grid grid-cols-2 gap-2">
            <div>
              <p className="text-xs text-gray-500">Check-in</p>
              <p className="text-sm font-medium">{formatDate(booking.check_in)}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Check-out</p>
              <p className="text-sm font-medium">{formatDate(booking.check_out)}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Nights</p>
              <p className="text-sm font-medium">{booking.nights}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Total Price</p>
              <p className="text-sm font-medium">{booking.total_price} APT</p>
            </div>
          </div>
        </div>
        
        <div className="mt-4 md:mt-0 flex flex-col items-end">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
            {booking.status}
          </span>
          
          {booking.status === 'Confirmed' && (
            <button
              onClick={handleCancel}
              className="mt-2 bg-red-100 hover:bg-red-200 text-red-800 py-1 px-3 rounded-md text-xs font-medium"
            >
              Cancel Booking
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingCard;