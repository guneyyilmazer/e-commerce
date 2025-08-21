import PublicLayout from './components/layout/PublicLayout'
import Products from './components/products'
import Link from 'next/link'

export default function page() {
  return (
    <PublicLayout className="min-h-screen bg-gray-50">

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Welcome Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
            Welcome to Our Store
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover amazing products at unbeatable prices. Shop now and experience the best online shopping experience.
          </p>
          <div className="mt-8">
            <Link 
              href="/products" 
              className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Shop Now
            </Link>
          </div>
        </div>

        {/* Featured Products Section */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Featured Products</h3>
          <Products />
        </div>

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-blue-600 text-2xl">🚚</span>
            </div>
            <h4 className="text-xl font-semibold mb-2">Fast Shipping</h4>
            <p className="text-gray-600">Free shipping on orders over $50</p>
          </div>
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-green-600 text-2xl">✅</span>
            </div>
            <h4 className="text-xl font-semibold mb-2">Quality Guarantee</h4>
            <p className="text-gray-600">30-day money back guarantee</p>
          </div>
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-purple-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-purple-600 text-2xl">🔒</span>
            </div>
            <h4 className="text-xl font-semibold mb-2">Secure Payment</h4>
            <p className="text-gray-600">SSL encrypted secure checkout</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2024 E Commerce Store. All rights reserved.</p>
        </div>
      </footer>
    </PublicLayout>
  )
}