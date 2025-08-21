import React from 'react'
import PublicLayout from '../components/layout/PublicLayout'
import Link from 'next/link'
import CartItems from './cart-items'
import { Product } from '../types/product'

type CartItem = Product & { quantity: number }


export default function CartPage() {

  return (
    <PublicLayout className="min-h-screen bg-gray-50">
<CartItems/>
    </PublicLayout>
  )
}
