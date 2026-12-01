export default function ProductCard({ name, price, image }) {
  return (
    <article className="product-card">
      <img src={image} alt={name} />
      <h2>{name}</h2>
      <p>{price}</p>
      <button type="button">Add to cart</button>
    </article>
  )
}
