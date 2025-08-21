import React from 'react'
import type { Product as ProductType } from '@/app/types/product'
import Product from './product'
import { fetchProducts } from '../utils/api'

export default async function Products() {
    const products = await fetchProducts()

  return (
    <div>
        <div className='flex flex-wrap'>
        {products && products.map((product: ProductType) => (
            <Product key={product.id} product={product} />
        ))}
        </div>

    </div>
  )
}
