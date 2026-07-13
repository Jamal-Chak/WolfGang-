import Head from 'next/head'
import Link from 'next/link'
import Layout from '../components/Layout'

export default function NotFound() {
  return (
    <Layout>
      <Head><title>404 · Wolf Gang</title></Head>
      <main className="not-found">
        <div>
          <p className="eyebrow">404</p>
          <h1>The page you’re looking for has moved.</h1>
          <Link href="/" className="button button-primary">Return home</Link>
        </div>
      </main>
    </Layout>
  )
}
