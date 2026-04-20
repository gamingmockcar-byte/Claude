import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { User, Package, MapPin, LogOut, ChevronRight, CreditCard } from 'lucide-react'
import { useStore } from '../store'
import { formatDollars } from '../lib/utils'

export default function Account() {
  const { state, logout, openAuth, dispatch } = useStore()
  const [addressForm, setAddressForm] = useState(false)
  const [addr, setAddr] = useState(state.user?.address ?? {
    name: '', line1: '', line2: '', city: '', state: '', zip: '', country: 'US',
  })

  if (!state.user) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center px-4">
        <div className="text-center">
          <div className="text-6xl mb-4">🔒</div>
          <h2 className="font-display font-black text-2xl text-white mb-2">Sign In Required</h2>
          <p className="text-gray-400 mb-6">Create a free account to track orders and manage your collection.</p>
          <button onClick={() => openAuth('signup')} className="btn-gold px-8 py-3 rounded-xl font-display font-bold">
            Create Free Account
          </button>
        </div>
      </div>
    )
  }

  const u = state.user

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-display font-black text-3xl text-white mb-8">My Account</h1>

        {/* Profile */}
        <div className="card-surface p-5 mb-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-aura-gold flex items-center justify-center">
                <span className="font-display font-black text-aura-black text-xl">{u.name[0].toUpperCase()}</span>
              </div>
              <div>
                <div className="font-display font-bold text-white text-lg">{u.name}</div>
                <div className="text-gray-400 text-sm">{u.email}</div>
              </div>
            </div>
            <button onClick={logout} className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-red-400 transition-colors">
              <LogOut size={14} /> Sign Out
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-aura-border">
            {[
              { label: 'Total Orders', value: state.orders.length },
              { label: 'Cards in Collection', value: u.collection.length },
              { label: 'Pending Shipments', value: u.collection.filter(c => c.shipmentStatus === 'pending').length },
            ].map(({ label, value }) => (
              <div key={label} className="text-center">
                <div className="font-display font-black text-2xl text-aura-gold">{value}</div>
                <div className="text-[11px] text-gray-500 mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          <Link to="/collection" className="card-surface p-4 flex items-center justify-between hover:border-aura-gold/30 transition-all group">
            <div className="flex items-center gap-3">
              <Package size={18} className="text-aura-gold" />
              <span className="font-medium text-white text-sm">My Collection</span>
            </div>
            <ChevronRight size={16} className="text-gray-500 group-hover:text-aura-gold transition-colors" />
          </Link>
          <Link to="/#drops" className="card-surface p-4 flex items-center justify-between hover:border-aura-gold/30 transition-all group">
            <div className="flex items-center gap-3">
              <CreditCard size={18} className="text-aura-gold" />
              <span className="font-medium text-white text-sm">Shop Drops</span>
            </div>
            <ChevronRight size={16} className="text-gray-500 group-hover:text-aura-gold transition-colors" />
          </Link>
        </div>

        {/* Order history */}
        <div className="card-surface mb-5">
          <div className="p-4 border-b border-aura-border">
            <h2 className="font-display font-bold text-white">Order History</h2>
          </div>
          {state.orders.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              <Package size={32} className="mx-auto mb-3 text-gray-600" />
              <p className="text-sm">No orders yet. <Link to="/#drops" className="text-aura-gold hover:underline">Shop drops →</Link></p>
            </div>
          ) : (
            <div className="divide-y divide-aura-border">
              {state.orders.map(order => (
                <div key={order.id} className="p-4 flex items-center justify-between">
                  <div>
                    <div className="font-medium text-white text-sm">{order.productName}</div>
                    <div className="text-xs text-gray-500 mt-0.5">
                      {new Date(order.createdAt).toLocaleDateString()} · {order.type === 'repack' ? `${order.spots} spot${(order.spots ?? 0) > 1 ? 's' : ''}` : 'Reveal'}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-aura-gold">{formatDollars(order.price)}</div>
                    <div className="text-[11px] text-green-400 mt-0.5">{order.status}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Shipping address */}
        <div className="card-surface">
          <div className="p-4 border-b border-aura-border flex items-center justify-between">
            <h2 className="font-display font-bold text-white">Shipping Address</h2>
            <button onClick={() => setAddressForm(v => !v)} className="text-xs text-aura-gold hover:underline">
              {addressForm ? 'Cancel' : 'Edit'}
            </button>
          </div>
          <div className="p-4">
            {!addressForm && u.address ? (
              <div className="flex items-start gap-3 text-sm text-gray-300">
                <MapPin size={16} className="text-aura-gold mt-0.5 shrink-0" />
                <div>
                  <div>{u.address.name}</div>
                  <div>{u.address.line1}{u.address.line2 ? `, ${u.address.line2}` : ''}</div>
                  <div>{u.address.city}, {u.address.state} {u.address.zip}</div>
                </div>
              </div>
            ) : !addressForm ? (
              <p className="text-sm text-gray-500">No address saved. <button onClick={() => setAddressForm(true)} className="text-aura-gold hover:underline">Add one →</button></p>
            ) : (
              <form
                onSubmit={e => {
                  e.preventDefault()
                  dispatch({ type: 'SET_USER', payload: { address: addr as any } })
                  setAddressForm(false)
                }}
                className="space-y-3"
              >
                {[
                  { field: 'name',  label: 'Full Name',   placeholder: 'John Smith' },
                  { field: 'line1', label: 'Address',      placeholder: '123 Main St' },
                  { field: 'line2', label: 'Apt/Suite',    placeholder: 'Apt 4B (optional)' },
                  { field: 'city',  label: 'City',         placeholder: 'New York' },
                  { field: 'state', label: 'State',        placeholder: 'NY' },
                  { field: 'zip',   label: 'ZIP Code',     placeholder: '10001' },
                ].map(({ field, label, placeholder }) => (
                  <div key={field}>
                    <label className="text-xs text-gray-400 font-medium mb-1 block">{label}</label>
                    <input
                      value={(addr as any)[field] ?? ''}
                      onChange={e => setAddr(a => ({ ...a, [field]: e.target.value }))}
                      placeholder={placeholder}
                      className="w-full bg-aura-black border border-aura-border rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-aura-gold/50 transition-all"
                    />
                  </div>
                ))}
                <button type="submit" className="btn-gold w-full py-2.5 rounded-lg font-bold text-sm">Save Address</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
