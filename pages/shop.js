import Head from 'next/head'
import Link from 'next/link'
import Layout from '../components/Layout'
import { useEffect, useMemo, useState } from 'react'
import { useCart } from '../components/CartContext'

export default function Shop() {
  const [products, setProducts] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [size, setSize] = useState('All')
  const [sortKey, setSortKey] = useState('featured')
  const [page, setPage] = useState(1)
  const pageSize = 6
  const { addItem, toggleWishlist, wishlist } = useCart()

  useEffect(() => {
    fetch('/api/products').then((r) => r.json()).then((data) => setProducts(Object.values(data)))
  }, [])

  const categories = useMemo(() => ['All', ...Array.from(new Set(products.map((product) => product.category || 'Uncategorized')))], [products])
  const sizes = useMemo(() => ['All', ...Array.from(new Set(products.flatMap((product) => product.variants?.sizes || [])))], [products])

  const filtered = useMemo(() => {
    return products
      .filter((product) => {
        if (category !== 'All' && product.category !== category) return false
        if (size !== 'All' && !product.variants?.sizes.includes(size)) return false
        if (search && !product.title.toLowerCase().includes(search.toLowerCase()) && !product.description.toLowerCase().includes(search.toLowerCase())) return false
        return true
      })
      .sort((a, b) => {
        if (sortKey === 'price-asc') return a.price - b.price
        if (sortKey === 'price-desc') return b.price - a.price
        return 0
      })
  }, [products, category, size, search, sortKey])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize)

  return (
    <Layout>
      <Head><title>Shop · Wolf Gang</title></Head>
      <main className="page-section">
        <section className="page-header">
          <p className="eyebrow">Shop</p>
          <h1>Curated for discipline and motion.</h1>
        </section>

        <section className="filter-panel">
          <div className="filter-group">
            <label>Search</label>
            <input value={search} onChange={(e) => { setSearch(e.target.value); setPage(1) }} placeholder="Search product names, styles, or materials" />
          </div>
          <div className="filter-group">
            <label>Category</label>
            <div className="pill-row">
              {categories.map((option) => (
                <button key={option} type="button" className={`pill-button ${option === category ? 'active' : ''}`} onClick={() => { setCategory(option); setPage(1) }}>
                  {option}
                </button>
              ))}
            </div>
          </div>
          <div className="filter-grid">
            <div className="filter-group">
              <label>Size</label>
              <select value={size} onChange={(e) => { setSize(e.target.value); setPage(1) }}>
                {sizes.map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
            </div>
            <div className="filter-group">
              <label>Sort</label>
              <select value={sortKey} onChange={(e) => setSortKey(e.target.value)}>
                <option value="featured">Featured</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
              </select>
            </div>
          </div>
        </section>

        <section className="product-grid">
          {paged.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="card-visual" style={{ backgroundImage: `linear-gradient(135deg, rgba(0,0,0,0.16), rgba(0,0,0,0.5)), url('${product.images[0]}')` }} />
              <h3>{product.title}</h3>
              <p>{product.category} · ${product.price}</p>
              <div className="button-row">
                <Link href={`/product/${product.id}`} className="text-link">View</Link>
                <button className="button button-primary" onClick={() => addItem(product.id)}>Add</button>
                <button className={`button button-secondary ${wishlist[product.id] ? 'active' : ''}`} onClick={() => toggleWishlist(product.id)}>
                  {wishlist[product.id] ? 'Saved' : 'Wishlist'}
                </button>
              </div>
            </article>
          ))}
        </section>

        <section className="pagination-row">
          <button className="button button-secondary" onClick={() => setPage(Math.max(1, page - 1))} disabled={page === 1}>Previous</button>
          <p>Page {page} of {totalPages}</p>
          <button className="button button-secondary" onClick={() => setPage(Math.min(totalPages, page + 1))} disabled={page === totalPages}>Next</button>
        </section>
      </main>
    </Layout>
  )
}
