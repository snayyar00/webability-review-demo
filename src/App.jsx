import NewsletterSignup from './components/NewsletterSignup'
import ProductCard from './components/ProductCard'

export default function App() {
  return (
    <main>
      <h1>Acme Store</h1>
      <ProductCard name="Trail backpack" price="$89" image="/backpack.jpg" />
      <NewsletterSignup onClose={() => {}} />
    </main>
  )
}
