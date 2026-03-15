"use client"

import { useCart } from "@/context/CartContext"
import { useState } from "react"

export default function CartPage() {
  const { items, removeItem, totalPrice, addItem, decreaseItem, clearCart } = useCart()
  const [showModal, setShowModal] = useState(false)
  const [finalPrice, setFinalPrice] = useState(0)

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-2xl font-bold">Cart</h1>

      {items.map((item) => (
        <div key={item.id} className="flex justify-between border p-4 mt-2">
          <div>
            <p>{item.title}</p>
            <p className="text-gray-500 text-sm">
              ${item.price} x {item.quantity}
            </p>
          </div>

          <div className="flex items-center gap-3">

            <button 
              onClick={() => decreaseItem(item.id)}
              className="bg-gray-200 text-black px-3 py-1 rounded hover:bg-gray-300"
            >
              -
            </button>

            <span className="font-bold w-4 text-center">{item.quantity}</span>

            <button
              onClick={() => addItem(item)}
              className="bg-gray-200 text-black px-3 py-1 rounded hover:bg-gray-300"
            >
              +
            </button>

            <button
              onClick={() => removeItem(item.id)}
              className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
            >
              Remove
            </button>
          </div>

        </div>
      ))}
      
      <div className="flex justify-between border-t border-gray-300 pt-4 mt-4 font-bold text-lg text-green-700">
        <span>Total Harga</span>
        <span>${totalPrice.toFixed(2)}</span>
      </div>  

      <button 
        onClick={() => {
          setFinalPrice(totalPrice)
          setShowModal(true)
          clearCart()
        }}
        className="w-full bg-blue-600 text-white py-3 mt-4 rounded-lg hover:bg-blue-700"
      >
        Checkout
      </button>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 text-center shadow-xl">
            
            <div className="text-5xl mb-4">🎉</div>

            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Terima Kasih!
            </h2>
            <p className="text-gray-500 mb-6">
              Pesanan kamu berhasil dibuat. Kami akan segera memproses pesananmu.
            </p>

            <div className="bg-green-50 rounded-xl p-4 mb-6">
              <p className="text-gray-500 text-sm">Total Pembayaran</p>
              <p className="text-3xl font-bold text-green-600 mt-1">
                ${finalPrice.toFixed(2)}
              </p>
            </div>

            <button
              onClick={() => setShowModal(false)}
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
            >
              Kembali ke Cart
            </button>

          </div>
        </div>
      )}

    </div>
  )
} 