import Link from 'next/link'
import { useCart } from './CartContext'

export default function Layout({ children }) {
  const { totalItems } = useCart();
  return (
    <div className="site-shell">
      <header className="site-header">
        <Link href="/" className="brand">WOLF GANG</Link>
        <nav className="site-nav" aria-label="Primary">
          <Link href="/">Home</Link>
          <Link href="/shop">Shop</Link>
          <Link href="/collections">Collections</Link>
          <Link href="/journal">Journal</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/wishlist">Wishlist</Link>
          <Link href="/account">Account</Link>
          <Link href="/cart">Cart{totalItems ? ` (${totalItems})` : ''}</Link>
        </nav>
      </header>
      <main>{children}</main>
    </div>
  )
}
