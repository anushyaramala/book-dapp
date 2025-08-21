// navbar.tsx
import { Link, useLocation } from 'react-router-dom';
import { useWallet } from '@aptos-labs/wallet-adapter-react';
import { WalletSelector } from '@/components/WalletSelector';

const Navbar = () => {
  const { connected } = useWallet();
  const location = useLocation();

  return (
    <nav className="relative z-50 bg-white/90 backdrop-blur border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to={"/home"} className="flex-shrink-0 font-bold text-xl text-indigo-700">
              AptosBookings
            </Link>
            <div className={`ml-6 flex space-x-6 ${connected ? '' : 'opacity-0 pointer-events-none select-none'}`}>
              <Link
                to="/home"
                className={`inline-flex items-center px-1 pt-1 border-b-2 text-base font-medium ${
                  location.pathname === '/home'
                    ? 'border-indigo-500 text-gray-900'
                    : 'border-transparent text-gray-800/90 hover:border-gray-300 hover:text-gray-900'
                }`}
              >
                Home
              </Link>
              {connected && (
                <>
                  <Link
                    to="/my-bookings"
                    className={`inline-flex items-center px-1 pt-1 border-b-2 text-base font-medium ${
                      location.pathname === '/my-bookings'
                        ? 'border-indigo-500 text-gray-900'
                        : 'border-transparent text-gray-800/90 hover:border-gray-300 hover:text-gray-900'
                    }`}
                  >
                    My Bookings
                  </Link>
                  <Link
                    to="/owner-dashboard"
                    className={`inline-flex items-center px-1 pt-1 border-b-2 text-base font-medium ${
                      location.pathname === '/owner-dashboard'
                        ? 'border-indigo-500 text-gray-900'
                        : 'border-transparent text-gray-800/90 hover:border-gray-300 hover:text-gray-900'
                    }`}
                  >
                    Owner Dashboard
                  </Link>
                </>
              )}
            </div>
          </div>
          <div className="flex items-center">
            <WalletSelector asLinkToConnect />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;