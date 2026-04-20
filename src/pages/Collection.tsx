import React from 'react'
import { Link } from 'react-router-dom'
import { Package, Truck, CheckCircle, Clock, AlertCircle } from 'lucide-react'
import { useStore } from '../store'
import { formatDollars, sportEmoji, tierColor } from '../lib/utils'

const STATUS_CONFIG = {
  pending:   { label: 'Pending',          icon: <Clock size={12} />,       color: 'text-gray-400',   bg: 'bg-gray-400/10  border-gray-400/20'   },
  requested: { label: 'Ship Requested',   icon: <Truck size={12} />,       color: 'text-blue-400',   bg: 'bg-blue-400/10  border-blue-400/20'   },
  shipped:   { label: 'Shipped',          icon: <Truck size={12} />,       color: 'text-yellow-400', bg: 'bg-yellow-400/10 border-yellow-400/20' },
  delivered: { label: 'Delivered',        icon: <CheckCircle size={12} />, color: 'text-green-400',  bg: 'bg-green-400/10 border-green-400/20'  },
}

export default function Collection() {
  const { state, dispatch, openAuth } = useStore()

  if (!state.user) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center px-4">
        <div className="text-center">
          <div className="text-6xl mb-4">🃏</div>
          <h2 className="font-display font-black text-2xl text-white mb-2">Your Collection</h2>
          <p className="text-gray-400 mb-6">Sign in to view and manage your card collection.</p>
          <button onClick={() => openAuth('signup')} className="btn-gold px-8 py-3 rounded-xl font-display font-bold">
            Create Free Account
          </button>
        </div>
      </div>
    )
  }

  const collection = state.user.collection
  const totalValue = collection.reduce((s, c) => s + c.estimatedValue, 0)
  const pendingShip = collection.filter(c => c.shipmentStatus === 'pending')

  const requestShip = (purchaseId: string) => {
    if (!state.user?.address) {
      alert('Please add a shipping address in your account settings first.')
      return
    }
    dispatch({ type: 'REQUEST_SHIP', payload: purchaseId })
  }

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display font-black text-3xl text-white">My Collection</h1>
            <p className="text-gray-400 text-sm mt-1">
              {collection.length} card{collection.length !== 1 ? 's' : ''} · Est. value {formatDollars(totalValue)}
            </p>
          </div>
          <Link to="/#reveals" className="btn-gold px-4 py-2 rounded-xl font-display font-bold text-sm flex items-center gap-1.5">
            + Add Cards
          </Link>
        </div>

        {/* Summary tiles */}
        {collection.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
            {[
              { label: 'Total Cards',    value: collection.length },
              { label: 'Est. Value',     value: formatDollars(totalValue) },
              { label: 'Pending Ship',   value: pendingShip.length },
              { label: 'On the Way',     value: collection.filter(c => c.shipmentStatus === 'shipped').length },
            ].map(({ label, value }) => (
              <div key={label} className="card-surface p-4 text-center">
                <div className="font-display font-black text-xl text-aura-gold">{value}</div>
                <div className="text-[11px] text-gray-500 mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Pending ship banner */}
        {pendingShip.length > 0 && (
          <div className="bg-aura-gold/10 border border-aura-gold/30 rounded-xl p-4 mb-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <AlertCircle size={18} className="text-aura-gold shrink-0" />
              <p className="text-sm text-white">
                <span className="font-bold">{pendingShip.length} card{pendingShip.length > 1 ? 's' : ''}</span> waiting to be shipped.
                {!state.user.address && ' Add a shipping address to request shipment.'}
              </p>
            </div>
            {state.user.address && (
              <button
                onClick={() => pendingShip.forEach(c => requestShip(c.purchaseId))}
                className="btn-gold px-4 py-2 rounded-lg font-bold text-sm shrink-0"
              >
                Ship All
              </button>
            )}
          </div>
        )}

        {/* Empty state */}
        {collection.length === 0 && (
          <div className="card-surface p-16 text-center">
            <div className="text-6xl mb-4">🃏</div>
            <h2 className="font-display font-bold text-xl text-white mb-2">No cards yet</h2>
            <p className="text-gray-400 text-sm mb-6">Buy a reveal or repack drop to start building your collection.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/#reveals" className="btn-gold px-6 py-2.5 rounded-xl font-display font-bold text-sm">
                Shop Reveals
              </Link>
              <Link to="/#drops" className="px-6 py-2.5 rounded-xl border border-aura-border text-gray-300 hover:border-aura-gold/50 text-sm font-medium transition-all">
                Shop Drops
              </Link>
            </div>
          </div>
        )}

        {/* Card grid */}
        {collection.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {collection.map(card => {
              const status = STATUS_CONFIG[card.shipmentStatus]
              return (
                <div key={card.purchaseId} className="card-surface overflow-hidden flex flex-col">
                  {/* Card art */}
                  <div className="aspect-[2.5/3.5] bg-gradient-to-br from-aura-border to-aura-black flex flex-col items-center justify-center border-b border-aura-border relative">
                    <div className="text-5xl mb-2">{sportEmoji(card.sport)}</div>
                    <div className="font-display font-bold text-white text-sm text-center px-4 leading-tight">{card.player}</div>
                    <div className="text-xs text-gray-400 mt-1">{card.year} {card.set}</div>
                    {card.trending && (
                      <div className="absolute top-3 right-3 bg-orange-500/20 border border-orange-500/30 rounded-full px-2 py-0.5 text-[9px] text-orange-400 font-bold">
                        TRENDING
                      </div>
                    )}
                  </div>

                  <div className="p-4 flex flex-col flex-1 gap-3">
                    <div className="flex items-center justify-between">
                      <div className={`font-display font-black text-lg ${tierColor(card.tier)}`}>
                        {formatDollars(card.estimatedValue)}
                      </div>
                      <div className={`flex items-center gap-1 text-xs border rounded-full px-2 py-0.5 ${status.bg} ${status.color}`}>
                        {status.icon}
                        {status.label}
                      </div>
                    </div>

                    <div className="text-xs text-gray-500">
                      {card.boardId ? 'Reveal Board' : 'Repack Drop'} · {new Date(card.purchasedAt).toLocaleDateString()}
                    </div>

                    {card.trackingNumber && (
                      <div className="text-xs text-blue-400 bg-blue-400/10 border border-blue-400/20 rounded-lg px-3 py-1.5">
                        Tracking: {card.trackingNumber}
                      </div>
                    )}

                    {card.shipmentStatus === 'pending' && (
                      <button
                        onClick={() => requestShip(card.purchaseId)}
                        className="btn-gold w-full py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5"
                      >
                        <Package size={13} />
                        Ship This Card
                      </button>
                    )}
                    {card.shipmentStatus === 'requested' && (
                      <div className="text-center text-xs text-blue-400 py-1">Shipment requested — processing soon</div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
