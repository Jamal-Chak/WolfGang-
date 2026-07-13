import Head from 'next/head'
import Layout from '../components/Layout'

export default function Terms() {
  return (
    <Layout>
      <Head><title>Terms · Wolf Gang</title></Head>
      <main className="page-section">
        <section className="page-header">
          <p className="eyebrow">Terms</p>
          <h1>Terms of service and our promise.</h1>
        </section>
        <section className="policy-card">
          <p>All purchases are subject to availability. Product imagery is representative and may vary slightly from the final item.</p>
        </section>
      </main>
    </Layout>
  )
}
