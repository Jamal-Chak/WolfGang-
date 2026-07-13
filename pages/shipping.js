import Head from 'next/head'
import Layout from '../components/Layout'

export default function Shipping() {
  return (
    <Layout>
      <Head><title>Shipping & Returns · Wolf Gang</title></Head>
      <main className="page-section">
        <section className="page-header">
          <p className="eyebrow">Shipping & Returns</p>
          <h1>Effortless delivery and easy exchanges.</h1>
        </section>
        <section className="policy-card">
          <p>Free shipping on orders over $250 and a 30-day return window for unworn items.</p>
        </section>
      </main>
    </Layout>
  )
}
