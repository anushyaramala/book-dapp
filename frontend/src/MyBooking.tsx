// MyBooking.tsx
import { useEffect } from 'react';
import { useWallet } from '@aptos-labs/wallet-adapter-react';
import { useBooking } from './BookingContext';
import BookingCard from './BookingCard';

const MyBookings = () => {
  const { account, connected } = useWallet();
  const { bookings, loading, fetchBookings } = useBooking();

  useEffect(() => {
    if (connected && account?.address) {
      fetchBookings(account.address.toStringLong());
    }
  }, [connected, account]);

  if (!connected) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">My Bookings</h1>
          <p className="text-gray-600">Please connect your wallet to view your bookings.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative max-w-7xl mx-auto px-4 py-8 z-[1]">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">My Bookings</h1>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
        </div>
      ) : bookings.length === 0 ? (
        <div className="bg-white/80 backdrop-blur rounded-2xl shadow-md p-8 text-center border border-white/50">
          <p className="text-gray-600">You don't have any bookings yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {bookings.map((booking) => (
            <div key={booking.id} className="group [transform-style:preserve-3d]">
              <div className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-x-3 group-hover:rotate-y-1">
                <BookingCard booking={booking} />
              </div>
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 -mt-2 h-2 bg-gradient-to-r from-indigo-500/40 via-blue-500/40 to-purple-500/40 blur rounded-full" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;