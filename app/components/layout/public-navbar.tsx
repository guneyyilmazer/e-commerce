import Link from 'next/link'

export default function Navbar() {
  return (
    <div className='flex justify-between items-center p-4 bg-gray-100'>
        <h1 className='text-2xl font-bold'>E-Commerce Store</h1>
        <div className='flex items-center gap-4'>
            <Link href='/products'>Products</Link>
            <Link href='/cart'>Cart</Link>
        </div>
    </div>
  )
}
