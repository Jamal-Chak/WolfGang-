import Head from 'next/head'
import Link from 'next/link'
import Layout from '../components/Layout'
import { useCart } from '../components/CartContext'

export default function Account() {
  const { totalItems, wishlistCount } = useCart()

  return (
    <Layout>
      <Head><title>Account · Wolf Gang</title></Head>
      <main className="page-section">
        <section className="page-header">
          <p className="eyebrow">Account</p>
          <h1>Welcome back, athlete.</h1>
        </section>
        <section className="account-grid">
          <article className="account-card">
            <h3>Profile</h3>
            <p>Manage your details, preferences and notifications.</p>
          </article>
          <article className="account-card">
            <h3>Orders</h3>
            <p><Link href="/orders" className="text-link">View recent orders</Link></p>
          </article>
          <article className="account-card">
            <h3>Wishlist</h3>
            <p>{wishlistCount} saved item{wishlistCount === 1 ? '' : 's'}.</p>
            <Link href="/wishlist" className="text-link">Open wishlist</Link>
          </article>
          <article className="account-card">
            <h3>Cart</h3>
            <p>{totalItems} item{totalItems === 1 ? '' : 's'} waiting in your bag.</p>
            <Link href="/cart" className="text-link">Review cart</Link>
          </article>
        </section>
      </main>
    </Layout>
  )
}
