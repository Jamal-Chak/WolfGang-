import Head from 'next/head'
import Link from 'next/link'
import Layout from '../components/Layout'
import { useCart } from '../components/CartContext'
import { useEffect, useState } from 'react'

export default function Wishlist() {
  const { wishlist, toggleWishlist } = useCart()
  const [products, setProducts] = useState({})

  useEffect(() => {
    fetch('/api/products').then((r) => r.json()).then(setProducts)
  }, [])

  const items = Object.keys(wishlist).map((id) => products[id]).filter(Boolean)

  return (
    <Layout>
      <Head><title>Wishlist · Wolf Gang</title></Head>
      <main className="page-section">
        <section className="page-header">
          <p className="eyebrow">Wishlist</p>
          <h1>Saved for later.</h1>
        </section>
        {items.length === 0 ? (
          <div className="detail-card">
            <p>Your wishlist is empty.</p>
            <Link href="/shop" className="button button-primary">Browse products</Link>
          </div>
        ) : (
          <section className="product-grid">
            {items.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="card-visual" style={{ backgroundImage: `linear-gradient(135deg, rgba(0,0,0,0.16), rgba(0,0,0,0.5)), url('${product.images[0]}')` }} />
                <h3>{product.title}</h3>
                <p>{product.category} · ${product.price}</p>
                <div className="button-row">
                  <Link href={`/product/${product.id}`} className="text-link">View</Link>
                  <button className="button button-secondary" type="button" onClick={() => toggleWishlist(product.id)}>
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </section>
        )}
      </main>
    </Layout>
  )
}
