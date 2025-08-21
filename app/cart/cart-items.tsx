"use client"
import React, { useEffect, useState } from "react"
import type { Product } from "../types/product"
import Image from "next/image"

type CartItem = Product

export default function CartItems() {
  const [cartItem, setCartItem] = useState<CartItem>()

  // Add selectedProduct from localStorage if present
  useEffect(() => {
    if (typeof window === "undefined") return
    const selected = localStorage.getItem("selectedProduct")
    if (selected) {
      const selectedProduct: Product = JSON.parse(selected)
      setCartItem(selectedProduct)
    }
  }, [])

  const handleRemove = () => {
    setCartItem(undefined)
    localStorage.removeItem("selectedProduct")
  }


  if (!cartItem) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-600 text-lg mb-6">Your cart is empty.</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <ul>
        <li
            key={cartItem.id}
            className="flex items-center border-b last:border-b-0 py-4"
          >
            <Image
              src={cartItem.image}
              alt={cartItem.title}
              className="w-20 h-20 object-contain rounded bg-gray-100 mr-6"
              width={80}
              height={80}
            />
            <div className="text-right">
            
             
              <button
                className="mt-2 text-red-500 text-xs underline"
                onClick={() => handleRemove()}
              >
                Remove
              </button>
            </div>
          </li>
      </ul>
      <div className="flex justify-between items-center mt-8">
        <span className="text-xl font-bold text-gray-900">Total:</span>
        <span className="text-2xl font-bold text-blue-600">
            ${cartItem.price}
        </span>
      </div>
    </div>
  )
}
