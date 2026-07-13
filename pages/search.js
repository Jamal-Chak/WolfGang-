import Head from 'next/head'
import Layout from '../components/Layout'

export default function Search() {
  return (
    <Layout>
      <Head><title>Search · Wolf Gang</title></Head>
      <main className="page-section">
        <section className="page-header">
          <p className="eyebrow">Search</p>
          <h1>Find the piece you have in mind.</h1>
        </section>
        <section className="detail-card">
          <input type="text" placeholder="Search collections, products or journal stories" />
          <p className="badge">Try: jacket, core set, discipline</p>
        </section>
      </main>
    </Layout>
  )
}
