import Head from 'next/head'
import Layout from '../components/Layout'

export default function Orders() {
  return (
    <Layout>
      <Head><title>Orders · Wolf Gang</title></Head>
      <main className="page-section">
        <section className="page-header">
          <p className="eyebrow">Orders</p>
          <h1>Recent purchases and shipping updates.</h1>
        </section>
        <section className="detail-card">
          <p>Order #WG-4021 · Delivered · 2 days ago</p>
          <p>Order #WG-3998 · In transit · 6 days ago</p>
        </section>
      </main>
    </Layout>
  )
}
