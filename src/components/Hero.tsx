import type { Product } from '../features/products/productsApi'

type HeroProps = {
  featured: Product
  onShowroom?: () => void
  onDemo?: () => void
  onView360?: () => void
}

function Hero({ featured, onShowroom, onDemo, onView360 }: HeroProps) {
  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">Immersive grooming</p>
        <h1>
          Build your beard & hair kit
          <span className="outline"> in 3D space.</span>
        </h1>
        <p className="lede">
          Step into a volumetric barbershop. Spin beard oils, clays, and curl care in 3D before you
          add them to your routine.
        </p>
        <div className="hero-actions">
          <button className="solid" onClick={onShowroom}>
            Enter showroom
          </button>
          <button className="ghost" onClick={onDemo}>
            Watch demo
          </button>
        </div>
        <div className="meta">
          <span>Real-time 3D previews</span>
          <span>AI grooming guide</span>
          <span>Texture-aware recs</span>
          <span>Next-day delivery</span>
        </div>
      </div>
      <div className="hero-stage">
        <div className="stage-platform">
          <div className="stage-ring" />
          <div className="stage-ring ring-2" />
          <div className="stage-ring ring-3" />
          <div className="floating-card">
            <div className="floating-sides">
              <span />
              <span />
              <span />
            </div>
            <img src={featured.image} alt={featured.name} fetchPriority="high" />
            <div className="floating-info">
              <div>
                <p className="eyebrow">Featured</p>
                <h3>{featured.name}</h3>
                <p>{featured.description}</p>
              </div>
              <button className="ghost" onClick={onView360}>
                View 360
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
