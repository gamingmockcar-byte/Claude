import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { StoreProvider } from './store'
import Layout from './components/Layout'
import Home from './pages/Home'
import DropDetail from './pages/DropDetail'
import RevealDetail from './pages/RevealDetail'
import Account from './pages/Account'
import Collection from './pages/Collection'
import Admin from './pages/Admin'
import AuthModal from './components/AuthModal'
import CheckoutModal from './components/CheckoutModal'

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/"                    element={<Home />} />
            <Route path="/drops/:slug"         element={<DropDetail />} />
            <Route path="/reveals/:slug"       element={<RevealDetail />} />
            <Route path="/account"             element={<Account />} />
            <Route path="/collection"          element={<Collection />} />
            <Route path="/admin"               element={<Admin />} />
          </Routes>
        </Layout>
        <AuthModal />
        <CheckoutModal />
      </BrowserRouter>
    </StoreProvider>
  )
}
