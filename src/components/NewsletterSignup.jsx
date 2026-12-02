export default function NewsletterSignup({ onClose }) {
  return (
    <div className="newsletter">
      <img src="/envelope.png" />
      <div className="close" onClick={onClose}>
        ✕
      </div>
      <h2>Get 10% off your first order</h2>
      <input type="email" placeholder="Email address" />
      <button type="submit">
        <svg viewBox="0 0 24 24" width="16" height="16">
          <path d="M2 12l20-8-8 20-2-9z" />
        </svg>
      </button>
    </div>
  )
}
