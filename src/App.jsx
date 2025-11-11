import React, { useState } from 'react'
import FoodCard from './components/foodcard'
import food1 from './assets/food1.jpg'
import food2 from './assets/food2.jpg'
import food3 from './assets/food3.jpg'
import AddToCart from './components/addtocart'
import Navbar from './components/navbar'
import './index.css' // keep index.css (tailwind directives)

const sample = [
  { image: food1, title: 'Creamy Mushroom Pasta', subtitle: 'Vegetarian — easy weeknight dinner', rating: 4.7, tags: ['Vegetarian','Pasta'], price: '$12' },
  { image: food2, title: 'Spicy Chicken Bowl', subtitle: 'High protein and flavourful', rating: 4.5, tags: ['Spicy','Chicken'], price: '$14' },
  { image: food3, title: 'Avocado Toast Deluxe', subtitle: 'Quick breakfast with a twist', rating: 4.2, tags: ['Breakfast','Quick'], price: '$8' },
  { image: food3, title: 'Grilled Salmon Bowl', subtitle: 'Fresh & healthy', rating: 4.8, tags: ['Fish','Healthy'], price: '$16' },
]

export default function App() {
  const [cart, setCart] = useState([])
  const [showCart, setShowCart] = useState(false)

  function handleAddToCart(item) {
    setCart((prev) => {
      const idx = prev.findIndex((p) => p.title === item.title)
      if (idx > -1) {
        const copy = [...prev]
        copy[idx] = { ...copy[idx], qty: (copy[idx].qty || 1) + 1 }
        return copy
      }
      return [...prev, { ...item, qty: 1 }]
    })
  }

  function handleRemoveFromCart(title) {
    setCart((prev) => prev.filter((i) => i.title !== title))
  }

  function handleChangeQty(title, qty) {
    if (qty <= 0) return handleRemoveFromCart(title)
    setCart((prev) => prev.map((i) => (i.title === title ? { ...i, qty } : i)))
  }

  const itemCount = cart.reduce((s, i) => s + (i.qty || 0), 0)
  const total = cart.reduce((s, i) => {
    const p = parseFloat(String(i.price || '').replace(/[^0-9.-]+/g, '')) || 0
    return s + p * (i.qty || 0)
  }, 0)

  return (
  <div className="min-h-screen flex justify-center bg-gradient-to-b from-blue-950 to-white py-8">
      <div className="w-full max-w-6xl p-6">
        {/* Navbar (desktop + mobile) */}
        <div className="mb-6">
          <Navbar />
        </div>

        <header className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl sm:text-5xl font-bold text-white bg-clip-text text-transparent">
              Foody
            </h1>
            <p className="text-sm text-white mt-1">Delicious recipes — curated for you</p>
          </div>

          <div className="text-right">
            <button
              onClick={() => setShowCart((v) => !v)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-white text-black hover:text-blue-500 transition"
            >
              Cart ({itemCount})
            </button>
            <div className="text-xs text-black mt-1">
              {total ? `Total: $${total.toFixed(2)}` : 'Cart empty'}
            </div>
          </div>
        </header>

        <main className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sample.map((s, i) => (
            <FoodCard key={i} {...s} onAddToCart={() => handleAddToCart(s)} />
          ))}
        </main>

        {showCart && (
          <AddToCart
            cart={cart}
            onClose={() => setShowCart(false)}
            onRemove={handleRemoveFromCart}
            onChangeQty={handleChangeQty}
          />
        )}
      </div>
    </div>
  )
}