import Head from 'next/head'
import Layout from '../components/Layout'

export default function Privacy() {
  return (
    <Layout>
      <Head><title>Privacy Policy · Wolf Gang</title></Head>
      <main className="page-section">
        <section className="page-header">
          <p className="eyebrow">Privacy Policy</p>
          <h1>Protecting your data and your preferences.</h1>
        </section>
        <section className="policy-card">
          <p>We use your information only to process orders, improve your experience, and keep you informed about exciting updates. You may opt out at any time.</p>
        </section>
      </main>
    </Layout>
  )
}
