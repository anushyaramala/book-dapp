import { useWallet } from '@aptos-labs/wallet-adapter-react'
import { useState } from 'react'

export default function AddRoomForm() {
  const { signAndSubmitTransaction } = useWallet()
  const [hotel, setHotel] = useState('')
  const [loc, setLoc] = useState('')
  const [price, setPrice] = useState('1000000') // 1e6 Octas = 0.001 APT example
  const [uri, setUri] = useState('')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: wire this to your contract payloads
    await signAndSubmitTransaction({ sender: undefined, data: { function: '', typeArguments: [], functionArguments: [] } })
    setHotel(''); setLoc(''); setPrice(''); setUri('')
    alert('Room added ✅')
  }

  return (
    <form onSubmit={submit} style={{display:'grid', gap:8, maxWidth:500}}>
      <input placeholder="Hotel name" value={hotel} onChange={e=>setHotel(e.target.value)} required />
      <input placeholder="Location" value={loc} onChange={e=>setLoc(e.target.value)} required />
      <input placeholder="Price per night (Octas)" value={price} onChange={e=>setPrice(e.target.value)} required />
      <input placeholder="Metadata URI" value={uri} onChange={e=>setUri(e.target.value)} />
      <button type="submit">Add Room</button>
    </form>
  )
}