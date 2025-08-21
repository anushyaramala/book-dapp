import { useEffect } from 'react'
import { useWallet } from '@aptos-labs/wallet-adapter-react'
import { useNavigate } from 'react-router-dom'
import { WalletSelector } from '@/components/WalletSelector'

export default function ConnectWalletPage() {
  const { connected } = useWallet()
  const navigate = useNavigate()

  useEffect(() => {
    if (connected) navigate('/home', { replace: true })
  }, [connected, navigate])

  return (
    <div className="relative min-h-screen flex items-center justify-center">
      <div className="absolute inset-0 z-10 overflow-hidden">
        {/* Top-right: Teal/Aqua Cyan */}
        <div
          className="absolute top-[-20%] right-[-10%] h-[50vh] w-[50vh] rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle at center, rgba(0, 180, 180, 0.9), rgba(0, 180, 180, 0) 60%)' }}
        />
        {/* Middle: Indigo/Navy */}
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 h-[40vh] w-[40vh] rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle at center, rgba(30, 30, 80, 0.8), rgba(30, 30, 80, 0) 60%)' }}
        />
        {/* Bottom-left: Magenta/Purple */}
        <div
          className="absolute bottom-[-10%] left-[-10%] h-[55vh] w-[55vh] rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle at center, rgba(180, 0, 120, 0.8), rgba(180, 0, 120, 0) 60%)' }}
        />
        {/* Secondary bottom blur (using a mix of colors for effect) */}
        <div
          className="absolute bottom-[-5%] left-[10%] h-[45vh] w-[45vh] rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle at center, rgba(30, 30, 80, 0.7), rgba(30, 30, 80, 0) 60%)' }}
        />
        {/* Overall Linear Gradient Background */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg, rgba(0, 180, 180, 0.4) 0%, rgba(30, 30, 80, 0.4) 60%, rgba(180, 0, 120, 0.4) 100%)' }}
        />
      </div>
      <div className="relative z-20 max-w-md w-full rounded-3xl border border-white/30 bg-white/70 backdrop-blur-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.25)] p-8 text-center">
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-gray-900">Blockchain Hotel Booking</h1>
        <p className="text-sm md:text-base text-gray-700 mt-2">Safe and secure</p>
        <div className="mt-6">
          <WalletSelector large />
        </div>
      </div>
    </div>
  )
}