import type { Product } from '../../features/products/productsApi'

type HomePageProps = {
  featured: Product | null
  products: Product[]
  onNav: (item: string) => void
  onAction: (message: string) => void
  onViewProduct: (product: Product) => void
}

function HomePage({ featured, products, onNav, onAction, onViewProduct }: HomePageProps) {
  return (
    <>
      <section className="landing-hero hero-royale">
        <div className="landing-overlay" />
        <div className="landing-copy royale-copy">
          <p className="eyebrow">House of luxury grooming</p>
          <h1>Oud-inspired rituals for hair, beard, and skin.</h1>
          <p className="lede">
            A curated atelier of serums, oils, and parfum. Explore in 3D, layer fragrances, and let AI refine your
            regimen.
          </p>
          <div className="hero-actions">
            <button className="solid" onClick={() => onNav('Shop')}>
              Shop collection
            </button>
            <button className="ghost" onClick={() => onAction('Book a virtual fitting')}>
              Book consultation
            </button>
          </div>
        </div>
      </section>

      <section className="landing-marquee">
        <span>Parfum</span>
        <span>Beard elixirs</span>
        <span>Hair serums</span>
        <span>Sea-salt sprays</span>
        <span>AI curation</span>
      </section>

      {featured && (
        <section className="landing-feature royale-feature">
          <img src={featured.image} alt={featured.name} />
          <div className="floating-info bottle-info">
            <div>
              <p className="eyebrow">{featured.category}</p>
              <h3>{featured.name}</h3>
              <p className="mini">{featured.description}</p>
            </div>
            <div className="detail-actions">
              <button className="ghost" onClick={() => onAction(`Loading 3D view of ${featured.name}`)}>
                3D view
              </button>
              <button className="solid" onClick={() => onViewProduct(featured)}>
                Explore
              </button>
            </div>
          </div>
        </section>
      )}

      <section className="landing-tiles royale-tiles">
        <div className="tile" onClick={() => onNav('Shop')}>
          <p className="eyebrow">Oud & Amber</p>
          <h3>Signature parfum</h3>
          <p>Layered accords, extrait-grade sillage.</p>
        </div>
        <div className="tile" onClick={() => onNav('Shop')}>
          <p className="eyebrow">Care rituals</p>
          <h3>Serums & detox</h3>
          <p>Silkening shampoos, cooling scalp detox, beard elixirs.</p>
        </div>
        <div className="tile" onClick={() => onNav('Shop')}>
          <p className="eyebrow">Finishing</p>
          <h3>Volume & texture</h3>
          <p>Sea-salt lift, matte powders, controlled hold.</p>
        </div>
      </section>

      <section className="landing-quote royale-quote">
        <p>A house of modern parfum and grooming — designed to be seen, spun, and savored in 3D.</p>
        <button className="ghost" onClick={() => onNav('Shop')}>
          Discover the house
        </button>
      </section>

      <section className="belt">
        <div className="belt-item">
          <p className="eyebrow">Bestsellers</p>
          <h3>Curated for daily rituals</h3>
          <p className="mini">Top picks across parfum, beard elixirs, and scalp detox.</p>
        </div>
        <div className="belt-products">
          {products.slice(0, 4).map((product) => (
            <button key={product.id} className="belt-card" onClick={() => onViewProduct(product)}>
              <img src={product.image} alt={product.name} />
              <div>
                <p className="eyebrow">{product.category}</p>
                <p>{product.name}</p>
                <span>{product.price}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="story">
        <div className="story-copy">
          <p className="eyebrow">House story</p>
          <h2>From London ateliers to your shelf.</h2>
          <p className="lede">
            Crafted accords, oud-forward signatures, and grooming serums built with perfumers and barbers. Every SKU is
            staged in 3D so you can explore texture, shine, and finish before you buy.
          </p>
          <div className="detail-actions">
            <button className="solid" onClick={() => onNav('Shop')}>
              Shop the house
            </button>
            <button className="ghost" onClick={() => onAction('Learn about sourcing')}>
              Sourcing & craft
            </button>
          </div>
        </div>
        <div className="story-media">
          <div className="story-img" />
        </div>
      </section>

      <section className="ritual">
        <p className="eyebrow">Layering ritual</p>
        <h3>Prep. Treat. Finish.</h3>
        <div className="ritual-steps">
          <div className="panel">
            <p className="eyebrow">01 Prep</p>
            <p className="mini">Charcoal detox + hydrating shampoo to reset scalp and beard.</p>
          </div>
          <div className="panel">
            <p className="eyebrow">02 Treat</p>
            <p className="mini">Beard elixir + parfum oil for silkening and long-wear scent.</p>
          </div>
          <div className="panel">
            <p className="eyebrow">03 Finish</p>
            <p className="mini">Sea-salt volume, matte powder, then mist with signature parfum.</p>
          </div>
        </div>
      </section>

      <section className="journal">
        <div className="journal-head">
          <div>
            <p className="eyebrow">Journal</p>
            <h3>Notes & inspirations</h3>
          </div>
          <button className="ghost" onClick={() => onAction('Opening journal')}>
            View journal
          </button>
        </div>
        <div className="journal-grid">
          <div className="journal-card">
            <p className="eyebrow">Scent</p>
            <h4>Oud layering guide</h4>
            <p className="mini">Blend parfum oil with extrait for depth and longevity.</p>
          </div>
          <div className="journal-card">
            <p className="eyebrow">Care</p>
            <h4>Cold-pressed beard elixirs</h4>
            <p className="mini">Why jojoba, argan, and squalane calm skin under coarse beards.</p>
          </div>
          <div className="journal-card">
            <p className="eyebrow">Finish</p>
            <h4>Matte powders vs sea salt</h4>
            <p className="mini">Choosing the right texture for airy lift or sculpted control.</p>
          </div>
        </div>
      </section>

      <section className="collection-grid">
        <div className="collection-card">
          <div className="collection-img img-amber" />
          <div className="collection-copy">
            <p className="eyebrow">Parfum house</p>
            <h4>Amber, Oud, Incense</h4>
            <p className="mini">Signature extrait blends to layer with grooming oils.</p>
            <button className="ghost" onClick={() => onNav('Shop')}>
              Explore parfum
            </button>
          </div>
        </div>
        <div className="collection-card">
          <div className="collection-img img-beard" />
          <div className="collection-copy">
            <p className="eyebrow">Beard atelier</p>
            <h4>Elixirs & balms</h4>
            <p className="mini">Cold-pressed botanicals for shine, calm, and soft control.</p>
            <button className="ghost" onClick={() => onNav('Shop')}>
              Shop beard care
            </button>
          </div>
        </div>
        <div className="collection-card">
          <div className="collection-img img-hair" />
          <div className="collection-copy">
            <p className="eyebrow">Hair rituals</p>
            <h4>Detox, volume, matte</h4>
            <p className="mini">Scalp resets, salt sprays, and powders for tailored finish.</p>
            <button className="ghost" onClick={() => onNav('Shop')}>
              View hair edit
            </button>
          </div>
        </div>
      </section>

      <section className="press-band">
        <span>Featured in</span>
        <span>GQ</span>
        <span>Esquire</span>
        <span>Vogue Grooming</span>
        <span>Highsnobiety</span>
      </section>

      <section className="sample-cta">
        <div>
          <p className="eyebrow">Discover the house</p>
          <h3>Order a discovery set</h3>
          <p className="mini">Sample our parfum oils and beard elixirs before you commit.</p>
        </div>
        <button className="solid" onClick={() => onAction('Ordering discovery set')}>
          Build your set
        </button>
      </section>
    </>
  )
}

export default HomePage
