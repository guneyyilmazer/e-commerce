import React from 'react'
import PublicLayout from '../components/layout/PublicLayout'
import CartItems from './cart-items'


export default function CartPage() {

  return (
    <PublicLayout className="min-h-screen bg-gray-50">
<CartItems/>
    </PublicLayout>
  )
}
