import Head from 'next/head'
import Link from 'next/link'
import Layout from '../components/Layout'

export default function Home() {
  return (
    <Layout>
      <Head>
        <title>Wolf Gang | Premium Athletic Lifestyle</title>
      </Head>
      <section className="hero-panel">
        <div className="hero-copy">
          <p className="eyebrow">New season / 2026 edition</p>
          <h1>Train like the future depends on it.</h1>
          <p className="hero-text">Premium athletic essentials crafted for discipline, power, and quiet confidence.</p>
          <div className="hero-actions">
            <Link href="/shop" className="button button-primary">Shop the drop</Link>
            <Link href="/journal" className="button button-secondary">Read the manifesto</Link>
          </div>
        </div>
        <div className="hero-indicator">
          <span />
          <p>Scroll to explore</p>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">Brand manifesto</p>
          <h2>Every piece is built to move with intent.</h2>
        </div>
        <div className="feature-strip">
          <article className="info-card">
            <h3>Purpose-driven design</h3>
            <p>Function first, refined with premium materials and timeless silhouettes.</p>
          </article>
          <article className="info-card">
            <h3>Quiet luxury</h3>
            <p>Subtle details, bold confidence, and athletic performance for the modern day.</p>
          </article>
          <article className="info-card">
            <h3>Community focus</h3>
            <p>Built for those who move through life with discipline, strength, and quiet ambition.</p>
          </article>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <p className="eyebrow">Featured collection</p>
          <h2>Our latest performance layers.</h2>
        </div>
        <div className="product-grid">
          <article className="product-card">
            <div className="card-visual visual-one" />
            <h3>Urban Core Set</h3>
            <p>Layered essentials engineered for daily discipline.</p>
          </article>
          <article className="product-card">
            <div className="card-visual visual-two" />
            <h3>Velocity Jacket</h3>
            <p>Technical outerwear with a sleek silhouette and premium finish.</p>
          </article>
          <article className="product-card">
            <div className="card-visual visual-three" />
            <h3>Anchor Hoodie</h3>
            <p>Warm, clean, and made for cold mornings and late nights.</p>
          </article>
        </div>
      </section>

      <section className="section-block lifestyle-grid">
        <div className="page-intro">
          <p className="eyebrow">Lifestyle</p>
          <h2>Live the movement.</h2>
          <p>The Wolf Gang story is about more than gear — it’s a mindset built from sweat, recovery, and relentless focus.</p>
        </div>
        <div className="gallery-grid">
          <div className="gallery-card visual-one"> </div>
          <div className="gallery-card visual-two"> </div>
          <div className="gallery-card visual-three"> </div>
        </div>
      </section>

      <section className="section-block newsletter-card">
        <div>
          <p className="eyebrow">Newsletter</p>
          <h2>Stay informed on drops, stories, and exclusive access.</h2>
          <p>Receive curated updates and product launches designed for the premium athlete.</p>
        </div>
        <form className="signup-form" onSubmit={(e) => e.preventDefault()}>
          <input type="email" placeholder="Enter your email" aria-label="Email address" />
          <button type="submit" className="button-primary">Join the list</button>
        </form>
      </section>
    </Layout>
  )
}
