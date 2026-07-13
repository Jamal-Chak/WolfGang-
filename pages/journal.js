import Head from 'next/head'
import Layout from '../components/Layout'

export default function Journal() {
  return (
    <Layout>
      <Head><title>Journal · Wolf Gang</title></Head>
      <main className="page-section">
        <section className="page-header">
          <p className="eyebrow">Journal</p>
          <h1>Essays, rituals and reflections.</h1>
        </section>
        <section className="article-grid">
          <article className="article-card">
            <h3>Morning rituals</h3>
            <p>How high performers build focus before the world asks for anything.</p>
          </article>
          <article className="article-card">
            <h3>Training with intent</h3>
            <p>Why the best routines are simple, consistent, and deeply personal.</p>
          </article>
          <article className="article-card">
            <h3>Crafted for the long run</h3>
            <p>Understanding why premium materials and purpose-built design matter.</p>
          </article>
          <article className="article-card">
            <h3>Recovery is discipline</h3>
            <p>Sleep, stillness and performance are not separate ideas.</p>
          </article>
        </section>
      </main>
    </Layout>
  )
}
