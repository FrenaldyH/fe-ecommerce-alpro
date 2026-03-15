"use client"

import { useParams, useRouter } from "next/navigation" 
import Image from "next/image"
import { useProduct } from "@/hooks/useProduct"
import { useState } from "react"
import { Button } from "@/components/ui/Button"
import { useCart } from "@/context/CartContext"

export default function ProductDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const { data } = useProduct(id as string)
  const { addItem } = useCart()
  const [quantity, setQuantity] = useState(1)

  if (!data) return <div>Loading...</div>

const handleAddToCart = () => {
    addItem({
      id: data.id,
      title: data.title,
      price: data.price,
      image: data.image,
      quantity: quantity,
    })
    setQuantity(1)
  }

  return (
    <div className="max-w-6xl mx-auto bg-white p-8 rounded-xl shadow-sm">

      <button
        onClick={() => router.back()}
        className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 mb-6"
      >
        ← Back
      </button>

      <div className="grid md:grid-cols-2 gap-10">
        <div className="flex justify-center">
          <Image
            src={data.image}
            alt={data.title}
            width={320}
            height={320}
            className="h-80 object-contain"
          />
        </div>

        <div>
          <h1 className="text-2xl font-bold">{data.title}</h1>
          <p className="text-gray-600 mt-4">{data.description}</p>

          <p className="mt-6 text-3xl font-bold text-blue-600">
            ${data.price.toLocaleString('id-ID')} 
          </p>

          <div className="flex items-center gap-3 mt-6">
            <button
              onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
              className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300"
            >
              −
            </button>
            <span className="font-bold w-6 text-center">{quantity}</span>
            <button
              onClick={() => setQuantity((prev) => prev + 1)}
              className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300"
            >
              +
            </button>
          </div>

          <p className="mt-4 text-xl font-semibold text-green-700">
            Total: ${ data.price * quantity}
          </p>

          <div className="mt-6">
            <Button onClick={handleAddToCart}>Add to Cart</Button>
          </div>
        </div>
      </div>
    </div>
  )
}