'use client'

import Link from 'next/link'
import { useAuth } from '../hooks/useAuth'
import { useCart } from '../hooks/useCart'
import { ShoppingCartIcon, UserIcon, MenuIcon, XIcon } from '@heroicons/react/outline'
import { useState } from 'react'

export default function Layout({ children }) {
  const { user, logout } = useAuth()
  const { cart } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)

  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0)

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link href="/" className="text-2xl font-bold text-primary">
              Clothing Brand
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex space-x-6">
              <Link href="/" className="hover:text-primary">Home</Link>
              <Link href="/products" className="hover:text-primary">Products</Link>
              <Link href="/products?category=men" className="hover:text-primary">Men</Link>
              <Link href="/products?category=women" className="hover:text-primary">Women</Link>
              <Link href="/products?category=streetwear" className="hover:text-primary">Streetwear</Link>
              <Link href="/products?category=sportswear" className="hover:text-primary">Sportswear</Link>
            </nav>

            {/* User Actions */}
            <div className="flex items-center space-x-4">
              <Link href="/cart" className="relative">
                <ShoppingCartIcon className="w-6 h-6" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartItemCount}
                  </span>
                )}
              </Link>

              {user ? (
                <div className="relative">
                  <button onClick={() => setMenuOpen(!menuOpen)} className="flex items-center">
                    <UserIcon className="w-6 h-6" />
                  </button>
                  {menuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white border rounded shadow-lg z-10">
                      <Link href="/account" className="block px-4 py-2 hover:bg-gray-100">My Account</Link>
                      {user.role === 'admin' && (
                        <Link href="/admin" className="block px-4 py-2 hover:bg-gray-100">Admin Dashboard</Link>
                      )}
                      <button onClick={logout} className="block w-full text-left px-4 py-2 hover:bg-gray-100">Logout</button>
                    </div>
                  )}
                </div>
              ) : (
                <Link href="/auth/login" className="hover:text-primary">Login</Link>
              )}

              {/* Mobile Menu Button */}
              <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden">
                {menuOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Nav */}
          {menuOpen && (
            <nav className="md:hidden mt-4 pb-4 border-t pt-4">
              <div className="flex flex-col space-y-2">
                <Link href="/" className="hover:text-primary">Home</Link>
                <Link href="/products" className="hover:text-primary">Products</Link>
                <Link href="/products?category=men" className="hover:text-primary">Men</Link>
                <Link href="/products?category=women" className="hover:text-primary">Women</Link>
                <Link href="/products?category=streetwear" className="hover:text-primary">Streetwear</Link>
                <Link href="/products?category=sportswear" className="hover:text-primary">Sportswear</Link>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-secondary text-white py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">Clothing Brand</h3>
              <p>Your premium fashion destination.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><Link href="/products" className="hover:text-primary">Products</Link></li>
                <li><Link href="/cart" className="hover:text-primary">Cart</Link></li>
                <li><Link href="/account" className="hover:text-primary">Account</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Categories</h4>
              <ul className="space-y-2">
                <li><Link href="/products?category=men" className="hover:text-primary">Men</Link></li>
                <li><Link href="/products?category=women" className="hover:text-primary">Women</Link></li>
                <li><Link href="/products?category=streetwear" className="hover:text-primary">Streetwear</Link></li>
                <li><Link href="/products?category=sportswear" className="hover:text-primary">Sportswear</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Newsletter</h4>
              <p className="mb-2">Subscribe for updates</p>
              <Link href="#newsletter" className="text-primary hover:underline">Sign up</Link>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center">
            <p>&copy; 2024 Clothing Brand. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
