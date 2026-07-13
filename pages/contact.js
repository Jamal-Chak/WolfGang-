import Head from 'next/head'
import Layout from '../components/Layout'

export default function Contact() {
  return (
    <Layout>
      <Head><title>Contact · Wolf Gang</title></Head>
      <main className="page-section">
        <section className="page-header">
          <p className="eyebrow">Contact</p>
          <h1>Questions, wholesale inquiries or a private consultation.</h1>
        </section>
        <section className="form-grid">
          <form className="contact-form detail-card">
            <div className="form-field">
              <input type="text" placeholder="Name" />
            </div>
            <div className="form-field">
              <input type="email" placeholder="Email" />
            </div>
            <div className="form-field">
              <textarea placeholder="How can we help?"></textarea>
            </div>
            <button type="submit">Send message</button>
          </form>
          <div className="detail-card">
            <h3>Studio</h3>
            <p>hello@wolfgang.com<br/>+1 (310) 555-0147</p>
            <p>Based in Los Angeles, available worldwide.</p>
          </div>
        </section>
      </main>
    </Layout>
  )
}
