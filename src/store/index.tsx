import React, { createContext, useContext, useReducer, useEffect } from 'react'
import type { User, CartItem, Order, PurchasedCard } from '../types'

// ── State ──────────────────────────────────────────────────────────────────────
interface StoreState {
  user: User | null
  cart: CartItem[]
  orders: Order[]
  isAuthOpen: boolean
  authMode: 'login' | 'signup'
  checkoutItem: CartItem | null
  revealResult: PurchasedCard | null
}

const INIT: StoreState = {
  user: null,
  cart: [],
  orders: [],
  isAuthOpen: false,
  authMode: 'login',
  checkoutItem: null,
  revealResult: null,
}

// ── Actions ────────────────────────────────────────────────────────────────────
type Action =
  | { type: 'LOGIN';          payload: User }
  | { type: 'LOGOUT' }
  | { type: 'SET_USER';       payload: Partial<User> }
  | { type: 'ADD_TO_CART';    payload: CartItem }
  | { type: 'REMOVE_FROM_CART'; payload: string }
  | { type: 'CLEAR_CART' }
  | { type: 'ADD_ORDER';      payload: Order }
  | { type: 'ADD_CARD';       payload: PurchasedCard }
  | { type: 'REQUEST_SHIP';   payload: string }
  | { type: 'OPEN_AUTH';      payload: 'login' | 'signup' }
  | { type: 'CLOSE_AUTH' }
  | { type: 'SET_CHECKOUT';   payload: CartItem | null }
  | { type: 'SET_REVEAL';     payload: PurchasedCard | null }

function reducer(state: StoreState, action: Action): StoreState {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, user: action.payload, isAuthOpen: false }
    case 'LOGOUT':
      return { ...state, user: null, cart: [], orders: [] }
    case 'SET_USER':
      if (!state.user) return state
      return { ...state, user: { ...state.user, ...action.payload } }
    case 'ADD_TO_CART': {
      const exists = state.cart.find(i => i.id === action.payload.id)
      if (exists) {
        return { ...state, cart: state.cart.map(i => i.id === action.payload.id ? { ...i, quantity: i.quantity + 1 } : i) }
      }
      return { ...state, cart: [...state.cart, action.payload] }
    }
    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter(i => i.id !== action.payload) }
    case 'CLEAR_CART':
      return { ...state, cart: [] }
    case 'ADD_ORDER':
      return { ...state, orders: [action.payload, ...state.orders] }
    case 'ADD_CARD':
      if (!state.user) return state
      return { ...state, user: { ...state.user, collection: [action.payload, ...state.user.collection] } }
    case 'REQUEST_SHIP':
      if (!state.user) return state
      return {
        ...state,
        user: {
          ...state.user,
          collection: state.user.collection.map(c =>
            c.purchaseId === action.payload ? { ...c, shipmentStatus: 'requested' } : c
          ),
        },
      }
    case 'OPEN_AUTH':
      return { ...state, isAuthOpen: true, authMode: action.payload }
    case 'CLOSE_AUTH':
      return { ...state, isAuthOpen: false }
    case 'SET_CHECKOUT':
      return { ...state, checkoutItem: action.payload }
    case 'SET_REVEAL':
      return { ...state, revealResult: action.payload }
    default:
      return state
  }
}

// ── Context ────────────────────────────────────────────────────────────────────
interface StoreCtx {
  state: StoreState
  dispatch: React.Dispatch<Action>
  login:         (email: string, name: string) => void
  logout:        () => void
  openAuth:      (mode: 'login' | 'signup') => void
  closeAuth:     () => void
  addToCart:     (item: CartItem) => void
  removeFromCart:(id: string) => void
  clearCart:     () => void
  openCheckout:  (item: CartItem) => void
  closeCheckout: () => void
  cartTotal:     number
  cartCount:     number
}

const Ctx = createContext<StoreCtx | null>(null)

const LS_KEY = 'aura_store'

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, INIT, (init) => {
    try {
      const saved = localStorage.getItem(LS_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        // Rehydrate dates
        if (parsed.user?.collection) {
          parsed.user.collection = parsed.user.collection.map((c: PurchasedCard) => ({
            ...c,
            purchasedAt: new Date(c.purchasedAt),
          }))
        }
        return { ...init, ...parsed }
      }
    } catch { /* ignore */ }
    return init
  })

  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify({ user: state.user, orders: state.orders }))
  }, [state.user, state.orders])

  const login = (email: string, name: string) => {
    const user: User = {
      id: `usr_${Date.now()}`,
      email,
      name,
      collection: [],
      orders: [],
    }
    dispatch({ type: 'LOGIN', payload: user })
  }

  const logout = () => dispatch({ type: 'LOGOUT' })
  const openAuth = (mode: 'login' | 'signup') => dispatch({ type: 'OPEN_AUTH', payload: mode })
  const closeAuth = () => dispatch({ type: 'CLOSE_AUTH' })
  const addToCart = (item: CartItem) => dispatch({ type: 'ADD_TO_CART', payload: item })
  const removeFromCart = (id: string) => dispatch({ type: 'REMOVE_FROM_CART', payload: id })
  const clearCart = () => dispatch({ type: 'CLEAR_CART' })
  const openCheckout = (item: CartItem) => dispatch({ type: 'SET_CHECKOUT', payload: item })
  const closeCheckout = () => dispatch({ type: 'SET_CHECKOUT', payload: null })

  const cartTotal = state.cart.reduce((sum, i) => sum + i.price * i.quantity, 0)
  const cartCount = state.cart.reduce((sum, i) => sum + i.quantity, 0)

  return (
    <Ctx.Provider value={{
      state, dispatch,
      login, logout, openAuth, closeAuth,
      addToCart, removeFromCart, clearCart,
      openCheckout, closeCheckout,
      cartTotal, cartCount,
    }}>
      {children}
    </Ctx.Provider>
  )
}

export function useStore(): StoreCtx {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useStore must be inside StoreProvider')
  return ctx
}
