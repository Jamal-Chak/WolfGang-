import Head from 'next/head'
import Layout from '../components/Layout'

export default function About() {
  return (
    <Layout>
      <Head><title>About · Wolf Gang</title></Head>
      <main className="page-section">
        <section className="page-header">
          <p className="eyebrow">About</p>
          <h1>We build for those who refuse to stand still.</h1>
          <p className="page-intro">Wolf Gang is a premium athletic lifestyle brand merging discipline, physical ambition and modern luxury into timeless essentials.</p>
        </section>
        <section className="summary-grid">
          <article className="detail-card">
            <h3>Identity</h3>
            <p>Modern, dark, and quietly powerful.</p>
          </article>
          <article className="detail-card">
            <h3>Craft</h3>
            <p>Premium materials and forever-relevant design.</p>
          </article>
        </section>
      </main>
    </Layout>
  )
}
