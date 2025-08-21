// WalletButton.tsx
import { } from 'react';
import { useWallet } from '@aptos-labs/wallet-adapter-react';

const WalletButton = () => {
  const { connect, disconnect, account, connected } = useWallet();

  const addr = account?.address?.toStringLong?.() || '';
  const truncatedAddress = addr
    ? `${addr.slice(0, 6)}...${addr.slice(-4)}`
    : '';

  return (
    <div className="flex items-center">
      {connected ? (
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-700">{truncatedAddress}</span>
          <button
            onClick={() => disconnect()}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium"
          >
            Disconnect
          </button>
        </div>
      ) : (
        <button
          onClick={() => connect('')}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium"
        >
          Connect Wallet
        </button>
      )}
    </div>
  );
};

export default WalletButton;