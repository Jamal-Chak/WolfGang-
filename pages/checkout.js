import Head from 'next/head'
import Layout from '../components/Layout'
import { useCart } from '../components/CartContext'
import products from '../data/products.json'
import { useMemo, useState } from 'react'

export default function Checkout() {
  const { cart, clearCart } = useCart()
  const [coupon, setCoupon] = useState('')
  const [discount, setDiscount] = useState(0)
  const [couponMessage, setCouponMessage] = useState('')

  const items = useMemo(
    () => Object.keys(cart).map((id) => ({ id, qty: cart[id], product: products[id] })).filter((item) => item.product),
    [cart]
  )

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.qty, 0)
  const shipping = subtotal > 300 ? 0 : 20
  const total = subtotal + shipping - discount

  function applyCoupon() {
    if (coupon.toLowerCase() === 'wolf10') {
      const value = Math.round(subtotal * 0.1)
      setDiscount(value)
      setCouponMessage('10% discount applied.')
    } else {
      setDiscount(0)
      setCouponMessage('Invalid code. Try WOLF10.')
    }
  }

  return (
    <Layout>
      <Head><title>Checkout · Wolf Gang</title></Head>
      <main className="page-section">
        <section className="page-header">
          <p className="eyebrow">Checkout</p>
          <h1>Secure payment and delivery.</h1>
        </section>
        <section className="checkout-grid">
          <div className="checkout-card">
            <div className="form-field"><input type="text" placeholder="Full name" /></div>
            <div className="form-field"><input type="email" placeholder="Email address" /></div>
            <div className="form-field"><input type="text" placeholder="Shipping address" /></div>
            <div className="form-field"><input type="text" placeholder="Card number" /></div>
            <div className="form-field"><input type="text" placeholder="Expiry date" /></div>
            <div className="form-field"><input type="text" placeholder="CVC" /></div>
            <button className="button button-primary" type="button" onClick={() => { clearCart(); alert('Purchase completed (simulation).') }}>Complete purchase</button>
          </div>
          <aside className="cart-summary">
            <h3>Order summary</h3>
            <div className="summary-line"><span>Subtotal</span><span>${subtotal}</span></div>
            <div className="summary-line"><span>Shipping</span><span>{shipping === 0 ? 'Complimentary' : `$${shipping}`}</span></div>
            <div className="summary-line"><span>Discount</span><span>-${discount}</span></div>
            <div className="summary-line total"><span>Total</span><span>${total}</span></div>
            <div className="form-field">
              <input value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="Coupon code" />
            </div>
            <button className="button button-secondary" type="button" onClick={applyCoupon}>Apply coupon</button>
            {couponMessage && <p className="coupon-message">{couponMessage}</p>}
            <p className="summary-copy">Guest checkout ready. Orders will be confirmed by email.</p>
          </aside>
        </section>
      </main>
    </Layout>
  )
}
