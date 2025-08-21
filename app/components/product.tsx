"use client"
import type { Product } from '@/app/types/product'
import Image from 'next/image'

export default function Product({ product }: { product: Product }) {
  return (
    <div className="flex flex-col max-w-xs bg-white rounded-lg shadow-md m-4 p-4 transition-transform hover:scale-105 hover:shadow-lg">
      <div className="flex justify-center items-center mb-4">
        <Image
          className="w-32 h-32 object-contain rounded-md bg-gray-50"
          src={product.image}
          alt={product.title}
          width={128}
          height={128}
        />
      </div>
      <h2 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">{product.title}</h2>
      <p className="text-gray-600 text-sm mb-4 line-clamp-3">{product.description}</p>
      <div className="mt-auto flex items-center justify-between">
        <span className="text-xl font-bold text-blue-600">${product.price.toFixed(2)}</span>
        <button  onClick={() => {
    // Store the clicked product in localStorage
    if (typeof window !== "undefined") {
      localStorage.setItem('selectedProduct', JSON.stringify(product));
    }
    }} className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors">
          Add to Cart
        </button>
      </div>
    </div>
  )
}
