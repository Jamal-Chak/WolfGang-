import Head from 'next/head'
import Layout from '../components/Layout'

export default function Community() {
  return (
    <Layout>
      <Head><title>Community · Wolf Gang</title></Head>
      <main className="page-section">
        <section className="page-header">
          <p className="eyebrow">Community</p>
          <h1>A circle for those building their standard.</h1>
        </section>
        <section className="detail-card">
          <p>Join the weekly training reflections, private drops, and early access to future releases.</p>
          <div className="button-row">
            <a className="button button-primary" href="/contact">Join now</a>
            <a className="button button-secondary" href="/faq">Frequently asked questions</a>
          </div>
        </section>
      </main>
    </Layout>
  )
}
