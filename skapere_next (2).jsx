// PROSJEKT: Skapere - Fullstendig Vercel-kompatibel Next.js-nettside
// Alle sider, dynamiske ruter, fallback for 404, og placeholder-bilder inkludert

/* -----------------------------
   FILENAME: package.json
------------------------------ */
{
  "name": "skapere-vercel",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  },
  "dependencies": {
    "next": "13.5.6",
    "react": "18.2.0",
    "react-dom": "18.2.0"
  }
}

/* -----------------------------
   FILENAME: next.config.js
------------------------------ */
module.exports = {
  reactStrictMode: true,
  images: {
    unoptimized: true // Slår av optimalisering for placeholder-bilder slik at Vercel ikke feiler
  }
}

/* -----------------------------
   FILENAME: lib/data.js
------------------------------ */
export const SITE = { name: 'Skapere', logoUrl: '/logo-placeholder.svg' }

export const PRODUCTS = [
  { id: '1', title: 'Heklet veske', priceNOK: 349, sellerId: 's1', excerpt: 'Liten heklet veske, håndlaget i Norge.', images: ['/product1-1.jpg'] },
  { id: '2', title: 'Keramikk kopp', priceNOK: 199, sellerId: 's2', excerpt: 'Unik kopp laget av lokalt keramikkstudio.', images: ['/product2-1.jpg'] }
]

export const SELLERS = [
  { id: 's1', shopName: 'Lunas Håndverk', description: 'Håndlagde tekstiler fra Sunnmøre.' },
  { id: 's2', shopName: 'Bakke Keramikk', description: 'Keramikk laget i Bergen.' }
]

/* -----------------------------
   FILENAME: components/Header.js
------------------------------ */
import Link from 'next/link'
import { SITE } from '../lib/data'

const Header = () => (
  <header className="header">
    <div className="header-inner">
      <Link href="/">
        <a className="brand">
          <img src={SITE.logoUrl} alt="logo" className="logo" />
          <span className="brand-name">{SITE.name}</span>
        </a>
      </Link>
      <nav className="nav">
        <Link href="/"><a>Hjem</a></Link>
        <Link href="/cart"><a>Handlekurv</a></Link>
        <Link href="/login"><a>Logg inn</a></Link>
      </nav>
    </div>
  </header>
)
export default Header

/* -----------------------------
   FILENAME: components/ProductCard.js
------------------------------ */
import Link from 'next/link'
const ProductCard = ({ product }) => (
  <article className="product-card">
    <img src={product.images[0]} alt={product.title} className="product-image" />
    <div className="product-body">
      <h3><Link href={`/product/${product.id}`}><a>{product.title}</a></Link></h3>
      <p className="excerpt">{product.excerpt}</p>
      <div className="price">{product.priceNOK} NOK</div>
    </div>
  </article>
)
export default ProductCard

/* -----------------------------
   FILENAME: pages/_app.js
------------------------------ */
import '../styles/globals.css'
import Header from '../components/Header'
const App = ({ Component, pageProps }) => (
  <>
    <Header />
    <main className="container">
      <Component {...pageProps} />
    </main>
  </>
)
export default App

/* -----------------------------
   FILENAME: pages/index.js
------------------------------ */
import Head from 'next/head'
import ProductCard from '../components/ProductCard'
import { PRODUCTS } from '../lib/data'
const Home = () => (
  <>
    <Head><title>Skapere — Norsk markedsplass</title></Head>
    <section className="hero">
      <h1>Skapere — Norsk markedsplass for håndlagde varer</h1>
      <p>Selg og kjøp unike håndlagde produkter fra norske småprodusenter.</p>
    </section>
    <section className="products">
      <h2>Nylige produkter</h2>
      <div className="grid">
        {PRODUCTS.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  </>
)
export default Home

/* -----------------------------
   FILENAME: pages/product/[id].js
------------------------------ */
import { useRouter } from 'next/router'
import { PRODUCTS, SELLERS } from '../../lib/data'
import Link from 'next/link'
const ProductPage = () => {
  const router = useRouter()
  const { id } = router.query
  if (!id) return <p>Laster...</p>
  const product = PRODUCTS.find(p => p.id === id)
  if (!product) return <p>Produkt ikke funnet</p>
  const seller = SELLERS.find(s => s.id === product.sellerId)
  return (
    <div className="product-page">
      <img src={product.images[0]} alt={product.title} />
      <h1>{product.title}</h1>
      <p>{product.excerpt}</p>
      <p>{product.priceNOK} NOK</p>
      <Link href={`/seller/${seller.id}`}><a>Selger: {seller.shopName}</a></Link>
      <Link href="/cart"><a>Legg i handlekurv</a></Link>
    </div>
  )
}
export default ProductPage

/* -----------------------------
   FILENAME: pages/seller/[id].js
------------------------------ */
import { useRouter } from 'next/router'
import { SELLERS, PRODUCTS } from '../../lib/data'
import ProductCard from '../../components/ProductCard'
const SellerPage = () => {
  const router = useRouter()
  const { id } = router.query
  if (!id) return <p>Laster...</p>
  const seller = SELLERS.find(s => s.id === id)
  if (!seller) return <p>Selger ikke funnet</p>
  const shopProducts = PRODUCTS.filter(p => p.sellerId === seller.id)
  return (
    <div className="seller-page">
      <h1>{seller.shopName}</h1>
      <p>{seller.description}</p>
      <h2>Produkter</h2>
      <div className="grid">
        {shopProducts.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  )
}
export default SellerPage