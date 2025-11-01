import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './styles.css'
import Home from './pages/Home'
import Product from './pages/Product'
import Cart from './pages/Cart'
import Auth from './pages/Auth'
import AdminProducts from './pages/AdminProducts'
import Checkout from './pages/Checkout'

function App(){
  return (
    <BrowserRouter 
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true
      }}
    >
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow">
          <div className="container mx-auto p-4 flex justify-between items-center">
            <h1 className="text-xl font-bold">ShopWave</h1>
            <nav className="space-x-4">
              <a href="/" className="hover:underline">Home</a>
              <a href="/cart" className="hover:underline">Cart</a>
              <a href="/auth" className="hover:underline">Login</a>
            </nav>
          </div>
        </header>
        <main className="container mx-auto p-4">
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/product/:id" element={<Product/>} />
            <Route path="/cart" element={<Cart/>} />
            <Route path="/auth" element={<Auth/>} />
            <Route path="/admin/products" element={<AdminProducts/>} />
            <Route path="/checkout" element={<Checkout/>} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(<App />)
