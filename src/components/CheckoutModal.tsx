import React, { useState, useEffect } from 'react'
import { X, CreditCard, Truck, Shield, Lock, CheckCircle, Smartphone } from 'lucide-react'
import { loadStripe } from '@stripe/stripe-js'
import {
  Elements,
  PaymentElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js'
import { useStore } from '../store'
import { formatDollars, getShipping, getTotal } from '../lib/utils'
import type { CartItem, Order, PurchasedCard } from '../types'

// ── Stripe init ────────────────────────────────────────────────────────────────
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const stripeKey = (import.meta as any).env?.VITE_STRIPE_PUBLISHABLE_KEY as string | undefined
const stripePromise = stripeKey ? loadStripe(stripeKey) : null

// ── Inner form ─────────────────────────────────────────────────────────────────
interface FormProps {
  item: CartItem
  subtotal: number
  onSuccess: () => void
}

function CheckoutForm({ item, subtotal, onSuccess }: FormProps) {
  const stripe    = useStripe()
  const elements  = useElements()
  const { state, dispatch } = useStore()

  const [loading,   setLoading]   = useState(false)
  const [error,     setError]     = useState<string | null>(null)
  const [canApple,  setCanApple]  = useState(false)
  const [name,      setName]      = useState(state.user?.name ?? '')
  const [email,     setEmail]     = useState(state.user?.email ?? '')

  const shipping = getShipping(subtotal)
  const total    = getTotal(subtotal)

  // Check Apple Pay / Google Pay availability
  useEffect(() => {
    if (!stripe) return
    const pr = stripe.paymentRequest({
      country: 'US',
      currency: 'usd',
      total: { label: 'Aura Repacks', amount: Math.round(total * 100) },
      requestPayerName:  true,
      requestPayerEmail: true,
      requestShipping:   true,
      shippingOptions: [{
        id:     'standard',
        label:  shipping === 0 ? 'Free Shipping' : 'Standard Shipping',
        detail: '5–10 business days',
        amount: Math.round(shipping * 100),
      }],
    })
    pr.canMakePayment().then(res => {
      if (res?.applePay || res?.googlePay) setCanApple(true)
    })
    pr.on('paymentmethod', async ev => {
      // ── SERVER INTEGRATION POINT ──────────────────────────────────────────
      // Replace the mock below with a real PaymentIntent from your backend:
      //   const { clientSecret } = await fetch('/api/create-payment-intent', {
      //     method: 'POST',
      //     headers: { 'Content-Type': 'application/json' },
      //     body: JSON.stringify({ amount: Math.round(total * 100), currency: 'usd' }),
      //   }).then(r => r.json())
      //   const { error, paymentIntent } = await stripe!.confirmCardPayment(
      //     clientSecret, { payment_method: ev.paymentMethod.id }, { handleActions: false }
      //   )
      //   if (error) { ev.complete('fail'); return }
      //   ev.complete('success')
      // ─────────────────────────────────────────────────────────────────────
      ev.complete('success')
      handleOrderSuccess()
    })
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stripe, total])

  const handleOrderSuccess = () => {
    const orderId = `ORD-${Date.now()}`
    const order: Order = {
      id:          orderId,
      type:        item.type,
      productId:   item.productId,
      productName: item.name,
      price:       total,
      spots:       item.quantity,
      createdAt:   new Date(),
      status:      'confirmed',
    }
    dispatch({ type: 'ADD_ORDER', payload: order })
    dispatch({ type: 'SET_CHECKOUT', payload: null })
    onSuccess()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!stripe || !elements) return

    setLoading(true)
    setError(null)

    // ── SERVER INTEGRATION POINT ──────────────────────────────────────────
    // In production, create a PaymentIntent first:
    //   const res = await fetch('/api/create-payment-intent', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({ amount: Math.round(total * 100) }),
    //   })
    //   const { clientSecret } = await res.json()
    //   const result = await stripe.confirmPayment({
    //     elements,
    //     clientSecret,
    //     confirmParams: { return_url: window.location.origin + '/account' },
    //     redirect: 'if_required',
    //   })
    //   if (result.error) { setError(result.error.message ?? 'Payment failed'); setLoading(false); return }
    // ─────────────────────────────────────────────────────────────────────

    // DEMO MODE — simulate a successful payment
    await new Promise(r => setTimeout(r, 1400))
    setLoading(false)
    handleOrderSuccess()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Apple Pay / Google Pay */}
      {canApple && (
        <div>
          <div id="payment-request-button" className="w-full" />
          <div className="flex items-center gap-3 my-4">
            <div className="flex-1 h-px bg-aura-border" />
            <span className="text-xs text-gray-500 font-medium">OR PAY WITH CARD</span>
            <div className="flex-1 h-px bg-aura-border" />
          </div>
        </div>
      )}

      {!canApple && (
        <div className="flex items-center gap-2 bg-aura-card border border-aura-border rounded-lg p-3 text-sm text-gray-400">
          <Smartphone size={16} className="text-aura-gold shrink-0" />
          <span>Apple Pay & Google Pay available on supported devices via Safari / Chrome.</span>
        </div>
      )}

      {/* Name & Email */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs text-gray-400 font-medium mb-1.5 block">Name</label>
          <input
            required
            value={name}
            onChange={e => setName(e.target.value)}
            className="w-full bg-aura-card border border-aura-border rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-aura-gold/50 focus:ring-1 focus:ring-aura-gold/20 transition-all"
            placeholder="John Smith"
          />
        </div>
        <div>
          <label className="text-xs text-gray-400 font-medium mb-1.5 block">Email</label>
          <input
            required
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full bg-aura-card border border-aura-border rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-aura-gold/50 focus:ring-1 focus:ring-aura-gold/20 transition-all"
            placeholder="john@email.com"
          />
        </div>
      </div>

      {/* Stripe PaymentElement */}
      <div>
        <label className="text-xs text-gray-400 font-medium mb-1.5 block">Card Details</label>
        <div className="stripe-element-wrap">
          {stripeKey ? (
            <PaymentElement
              options={{
                layout: 'tabs',
                wallets: { applePay: 'auto', googlePay: 'auto' },
              }}
            />
          ) : (
            <div className="py-6 text-center">
              <CreditCard size={28} className="text-aura-gold mx-auto mb-2" />
              <p className="text-sm text-gray-300 font-medium">Demo Mode — No Stripe Key</p>
              <p className="text-xs text-gray-500 mt-1">Add VITE_STRIPE_PUBLISHABLE_KEY to .env to enable real payments.</p>
              <div className="mt-4 space-y-3">
                <input
                  placeholder="Card number (e.g. 4242 4242 4242 4242)"
                  className="w-full bg-aura-black border border-aura-border rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-aura-gold/50 transition-all"
                  readOnly
                />
                <div className="grid grid-cols-2 gap-3">
                  <input placeholder="MM / YY" className="w-full bg-aura-black border border-aura-border rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none transition-all" readOnly />
                  <input placeholder="CVC" className="w-full bg-aura-black border border-aura-border rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none transition-all" readOnly />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Order summary */}
      <div className="bg-aura-black/50 border border-aura-border rounded-xl p-4 space-y-2 text-sm">
        <div className="flex justify-between text-gray-400">
          <span>{item.name}</span>
          <span>{formatDollars(item.price)}</span>
        </div>
        {item.quantity > 1 && (
          <div className="flex justify-between text-gray-400">
            <span>× {item.quantity} spots</span>
            <span>{formatDollars(subtotal)}</span>
          </div>
        )}
        <div className="flex justify-between text-gray-400">
          <span className="flex items-center gap-1">
            <Truck size={12} />
            Shipping
          </span>
          <span className={shipping === 0 ? 'text-aura-green font-bold' : ''}>
            {shipping === 0 ? 'FREE' : formatDollars(shipping)}
          </span>
        </div>
        {shipping === 0 && (
          <div className="text-[11px] text-aura-green bg-green-500/10 border border-green-500/20 rounded-lg px-3 py-1.5">
            🚚 Free shipping unlocked on orders $99.99+!
          </div>
        )}
        <div className="border-t border-aura-border pt-2 flex justify-between font-bold text-white">
          <span>Total</span>
          <span className="text-aura-gold text-lg">{formatDollars(total)}</span>
        </div>
      </div>

      {error && (
        <div className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="btn-gold w-full py-4 rounded-xl font-display font-black text-base flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? (
          <>
            <div className="w-4 h-4 border-2 border-aura-black/30 border-t-aura-black rounded-full animate-spin" />
            Processing…
          </>
        ) : (
          <>
            <Lock size={16} />
            Pay {formatDollars(total)} — Secure Checkout
          </>
        )}
      </button>

      <div className="flex items-center justify-center gap-4 text-[11px] text-gray-500">
        <span className="flex items-center gap-1"><Shield size={11} /> SSL Encrypted</span>
        <span>•</span>
        <span className="flex items-center gap-1"><CreditCard size={11} /> Stripe Secure</span>
        <span>•</span>
        <span>Apple Pay supported</span>
      </div>
    </form>
  )
}

// ── Success screen ─────────────────────────────────────────────────────────────
function Success({ item, onClose }: { item: CartItem; onClose: () => void }) {
  return (
    <div className="text-center py-6 animate-fadeIn">
      <div className="w-16 h-16 rounded-full bg-green-500/20 border border-green-500/40 flex items-center justify-center mx-auto mb-5">
        <CheckCircle size={32} className="text-green-400" />
      </div>
      <h3 className="font-display font-black text-2xl text-white mb-2">Order Confirmed!</h3>
      <p className="text-gray-400 text-sm mb-6 max-w-xs mx-auto">
        Your {item.name} has been secured. We'll process your order and send tracking info to your email.
      </p>
      <div className="bg-aura-card border border-aura-border rounded-xl p-4 mb-6 text-sm text-left space-y-2">
        <div className="flex justify-between text-gray-400">
          <span>Product</span>
          <span className="text-white font-medium">{item.name}</span>
        </div>
        <div className="flex justify-between text-gray-400">
          <span>Status</span>
          <span className="text-green-400 font-bold">✓ Confirmed</span>
        </div>
        <div className="flex justify-between text-gray-400">
          <span>Shipping</span>
          <span className="text-white">5–10 business days</span>
        </div>
      </div>
      <button onClick={onClose} className="btn-gold w-full py-3 rounded-xl font-display font-bold">
        Continue Shopping
      </button>
    </div>
  )
}

// ── Main modal ─────────────────────────────────────────────────────────────────
export default function CheckoutModal() {
  const { state, closeCheckout, openAuth } = useStore()
  const [success, setSuccess] = useState(false)
  const item = state.checkoutItem

  useEffect(() => {
    if (item) setSuccess(false)
  }, [item])

  if (!item) return null

  const subtotal = item.price * item.quantity
  const total    = getTotal(subtotal)

  const stripeAppearance = {
    theme: 'night' as const,
    variables: {
      colorPrimary:    '#D4AF37',
      colorBackground: '#1a1a1a',
      colorText:       '#ffffff',
      colorDanger:     '#EF4444',
      fontFamily:      'Inter, system-ui, sans-serif',
      borderRadius:    '8px',
    },
  }

  const content = (
    <div
      className="modal-overlay"
      onClick={e => { if (e.target === e.currentTarget) closeCheckout() }}
    >
      <div
        className="bg-aura-dark border border-aura-border rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto shadow-xl animate-slideUp"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-aura-border sticky top-0 bg-aura-dark z-10">
          <div>
            <h2 className="font-display font-black text-white text-lg">
              {success ? 'Order Confirmed' : 'Secure Checkout'}
            </h2>
            {!success && (
              <p className="text-xs text-gray-500 mt-0.5">
                Apple Pay · Google Pay · Credit Card
              </p>
            )}
          </div>
          <button onClick={closeCheckout} className="p-2 rounded-lg hover:bg-aura-card transition-colors text-gray-400 hover:text-white">
            <X size={18} />
          </button>
        </div>

        <div className="p-5">
          {success ? (
            <Success item={item} onClose={closeCheckout} />
          ) : !state.user ? (
            <div className="text-center py-8">
              <Lock size={32} className="text-aura-gold mx-auto mb-4" />
              <h3 className="font-display font-bold text-white text-lg mb-2">Sign In to Checkout</h3>
              <p className="text-gray-400 text-sm mb-6">Create a free account to purchase and track your orders.</p>
              <div className="flex flex-col gap-3">
                <button onClick={() => openAuth('signup')} className="btn-gold w-full py-3 rounded-xl font-display font-bold">
                  Create Free Account
                </button>
                <button onClick={() => openAuth('login')} className="w-full py-3 rounded-xl border border-aura-border text-gray-300 hover:border-aura-gold/50 transition-all font-medium text-sm">
                  Sign In
                </button>
              </div>
            </div>
          ) : stripePromise ? (
            <Elements
              stripe={stripePromise}
              options={{
                mode:        'payment',
                amount:      Math.round(total * 100),
                currency:    'usd',
                appearance:  stripeAppearance,
              }}
            >
              <CheckoutForm
                item={item}
                subtotal={subtotal}
                onSuccess={() => setSuccess(true)}
              />
            </Elements>
          ) : (
            <CheckoutForm
              item={item}
              subtotal={subtotal}
              onSuccess={() => setSuccess(true)}
            />
          )}
        </div>
      </div>
    </div>
  )

  return content
}
