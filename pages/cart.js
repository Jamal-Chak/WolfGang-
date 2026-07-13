import Head from 'next/head'
import Link from 'next/link'
import Layout from '../components/Layout'
import { useCart } from '../components/CartContext'
import { useEffect, useMemo, useState } from 'react'

export default function CartPage() {
  const { cart, setItem, removeItem, clearCart } = useCart()
  const [products, setProducts] = useState({})
  const [coupon, setCoupon] = useState('')
  const [discount, setDiscount] = useState(0)
  const [couponMessage, setCouponMessage] = useState('')

  useEffect(() => {
    fetch('/api/products').then((r) => r.json()).then(setProducts)
  }, [])

  const items = useMemo(
    () => Object.keys(cart).map((id) => ({ id, qty: cart[id], product: products[id] })).filter(Boolean),
    [cart, products]
  )
  const subtotal = items.reduce((s, it) => s + it.product.price * it.qty, 0)
  const shipping = subtotal > 300 ? 0 : 20
  const total = subtotal + shipping - discount

  function applyCoupon() {
    if (coupon.toLowerCase() === 'wolf10') {
      const value = Math.round(subtotal * 0.1)
      setDiscount(value)
      setCouponMessage('10% off applied.')
    } else {
      setDiscount(0)
      setCouponMessage('Invalid coupon code.')
    }
  }

  return (
    <Layout>
      <Head><title>Cart · Wolf Gang</title></Head>
      <main className="page-section">
        <section className="page-header">
          <p className="eyebrow">Cart</p>
          <h1>Your selected essentials.</h1>
        </section>
        <section className="checkout-grid">
          <div className="detail-card">
            <div className="cart-item-list">
              {items.length === 0 && <p>Your cart is empty. <Link href="/shop" className="text-link">Continue shopping.</Link></p>}
              {items.map((it) => (
                <div className="cart-item" key={it.id}>
                  <div>
                    <h4>{it.product.title}</h4>
                    <p>{it.product.category}</p>
                  </div>
                  <div className="cart-item-controls">
                    <button type="button" onClick={() => setItem(it.id, Math.max(1, it.qty - 1))}>-</button>
                    <span>{it.qty}</span>
                    <button type="button" onClick={() => setItem(it.id, it.qty + 1)}>+</button>
                    <button type="button" className="text-link" onClick={() => removeItem(it.id)}>Remove</button>
                  </div>
                  <p className="cart-item-price">${it.product.price * it.qty}</p>
                </div>
              ))}
            </div>
            <div className="coupon-panel">
              <label>Coupon code</label>
              <div className="coupon-row">
                <input value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="WOLF10" />
                <button type="button" className="button button-primary" onClick={applyCoupon}>Apply</button>
              </div>
              {couponMessage && <p className="coupon-message">{couponMessage}</p>}
            </div>
          </div>

          <aside className="cart-summary">
            <h3>Order summary</h3>
            <div className="summary-line"><span>Subtotal</span><span>${subtotal}</span></div>
            <div className="summary-line"><span>Discount</span><span>-${discount}</span></div>
            <div className="summary-line"><span>Shipping</span><span>{shipping === 0 ? 'Complimentary' : `$${shipping}`}</span></div>
            <div className="summary-line total"><span>Total</span><span>${total}</span></div>
            <p className="summary-copy">Estimated delivery 3–5 business days. Free shipping over $300.</p>
            <Link href="/checkout" className="button button-primary">Proceed to checkout</Link>
            <button className="button button-secondary" type="button" onClick={clearCart}>Clear cart</button>
          </aside>
        </section>
      </main>
    </Layout>
  )
}
