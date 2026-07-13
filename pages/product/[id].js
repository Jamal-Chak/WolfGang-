import Head from 'next/head'
import Link from 'next/link'
import Layout from '../../components/Layout'
import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/router'
import { useCart } from '../../components/CartContext'

export default function ProductPage() {
  const router = useRouter()
  const { id } = router.query
  const [product, setProduct] = useState(null)
  const [catalog, setCatalog] = useState({})
  const [size, setSize] = useState('M')
  const { addItem, toggleWishlist, wishlist } = useCart()

  useEffect(() => {
    fetch('/api/products').then((r) => r.json()).then((data) => {
      setCatalog(data)
      if (id) setProduct(data[id])
    })
  }, [id])

  useEffect(() => {
    if (product && product.variants?.sizes?.length > 0) {
      setSize(product.variants.sizes[0])
    }
  }, [product])

  const related = useMemo(() => Object.values(catalog).filter((item) => item.id !== id).slice(0, 2), [catalog, id])

  if (!product) return <Layout><div className="page-section">Loading…</div></Layout>

  const availability = product.stock > 8 ? 'In stock' : product.stock > 0 ? 'Limited stock' : 'Out of stock'

  return (
    <Layout>
      <Head>
        <title>{product.title} · Wolf Gang</title>
      </Head>
      <main className="page-section">
        <section className="split-section">
          <div>
            <div className="product-gallery">
              {product.images.map((image, index) => (
                <div key={index} className="gallery-thumb" style={{ backgroundImage: `url('${image}')` }} />
              ))}
            </div>
          </div>
          <div className="detail-card product-detail">
            <p className="eyebrow">Featured product</p>
            <h1 className="pd-title">{product.title}</h1>
            <p className="badge pd-price">${product.price}</p>
            <p>{product.description}</p>
            <div className="product-meta">
              <span>{product.category}</span>
              <span>{availability}</span>
            </div>
            <div className="form-grid">
              <label>
                Size
                <select value={size} onChange={(e) => setSize(e.target.value)}>
                  {product.variants.sizes.map((option) => <option key={option} value={option}>{option}</option>)}
                </select>
              </label>
              <label>
                Color
                <select>
                  {product.colors.map((option) => <option key={option} value={option}>{option}</option>)}
                </select>
              </label>
            </div>
            <p className="stock-copy">Shipping estimate: 3-5 business days.</p>
            <div className="button-row" style={{ marginTop: 16 }}>
              <button className="button button-primary" onClick={() => addItem(product.id, 1)}>Add to cart</button>
              <button className={`button button-secondary ${wishlist[product.id] ? 'active' : ''}`} onClick={() => toggleWishlist(product.id)}>
                {wishlist[product.id] ? 'Saved' : 'Add to wishlist'}
              </button>
            </div>
          </div>
        </section>

        <section className="section-block related-products">
          <div className="section-heading">
            <p className="eyebrow">Recommended</p>
            <h2>Complete your look.</h2>
          </div>
          <div className="product-grid">
            {related.map((item) => (
              <article key={item.id} className="product-card">
                <div className="card-visual" style={{ backgroundImage: `linear-gradient(135deg, rgba(0,0,0,0.16), rgba(0,0,0,0.5)), url('${item.images[0]}')` }} />
                <h3>{item.title}</h3>
                <p>${item.price}</p>
                <div className="button-row">
                  <Link href={`/product/${item.id}`} className="text-link">View</Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </Layout>
  )
}
