import Link from 'next/link'

export default function Navbar() {
  return (
    <div className='flex justify-between items-center p-4 bg-gray-100'>
        <h1 className='text-2xl font-bold'>Admin Dashboard</h1>
        <div className='flex items-center gap-4'>
            <Link href='/admin/products'>Products</Link>
            <Link href='/admin/orders'>Orders</Link>
            <Link href='/admin/users'>Users</Link>
            <Link href='/admin/settings'>Settings</Link>
        </div>
    </div>
  )
}
