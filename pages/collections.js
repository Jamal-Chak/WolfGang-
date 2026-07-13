import Head from 'next/head'
import Layout from '../components/Layout'

export default function Collections() {
  return (
    <Layout>
      <Head><title>Collections · Wolf Gang</title></Head>
      <main className="page-section">
        <section className="page-header">
          <p className="eyebrow">Collections</p>
          <h1>Built in layers, worn with intention.</h1>
        </section>
        <section className="summary-grid">
          <article className="detail-card">
            <h3>Studio Core</h3>
            <p>Refined layers for cold mornings, hard sessions, and city nights.</p>
          </article>
          <article className="detail-card">
            <h3>Velocity</h3>
            <p>Performance-first silhouettes with the discipline of a training uniform.</p>
          </article>
          <article className="detail-card">
            <h3>After Hours</h3>
            <p>Dark, polished pieces made for movement beyond the gym.</p>
          </article>
          <article className="detail-card">
            <h3>Foundation</h3>
            <p>Daily staples built from premium fabrics and precise construction.</p>
          </article>
        </section>
      </main>
    </Layout>
  )
}
