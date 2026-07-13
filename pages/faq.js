import Head from 'next/head'
import Layout from '../components/Layout'

export default function FAQ() {
  return (
    <Layout>
      <Head><title>FAQ · Wolf Gang</title></Head>
      <main className="page-section">
        <section className="page-header">
          <p className="eyebrow">FAQ</p>
          <h1>Everything you need to know before you buy.</h1>
        </section>
        <section className="policy-grid">
          <article className="faq-item">
            <h3>How long does shipping take?</h3>
            <p>Standard delivery usually takes 3 to 5 business days.</p>
          </article>
          <article className="faq-item">
            <h3>Do you offer exchanges?</h3>
            <p>Yes, exchanges are available for unused items within 30 days.</p>
          </article>
          <article className="faq-item">
            <h3>Is the fit true to size?</h3>
            <p>Our pieces are designed with a relaxed, athletic fit.</p>
          </article>
          <article className="faq-item">
            <h3>Do you ship worldwide?</h3>
            <p>Yes, international delivery is available for all regions.</p>
          </article>
        </section>
      </main>
    </Layout>
  )
}
