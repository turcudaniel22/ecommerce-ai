import { motion } from 'framer-motion'

type HomePageProps = {
  onNav: (item: string) => void
}

export function HomePage({ onNav }: HomePageProps) {
  return (
    <div className="home-page-container">
      {/* Cinematic Entrance */}
      <section className="hero-royale" style={{ 
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        marginTop: '-130px' 
      }}>
        <video autoPlay muted loop playsInline className="hero-video" style={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', zIndex: 0 }}>
          <source src="/assets/perfumes/hero-vid-2.mp4" type="video/mp4" />
        </video>
        <div className="landing-overlay" style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 1 }} />
        <div className="royale-copy" style={{ position: 'relative', zIndex: 2, textAlign: 'center', color: '#fff' }}>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="eyebrow" style={{ color: '#fff' }}>Est. Atelier</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.5 }}>SCENTIA</motion.h1>
          <p className="lede" style={{ color: '#fff', margin: '0 auto 40px' }}>A curated collective of rare essences.</p>
          <button className="solid" onClick={() => onNav('Fragrances')} style={{ background: '#fff', color: '#000' }}>Explore Collection</button>
        </div>
      </section>

      <div className="landing-marquee" style={{ backgroundColor: '#ffffff', color: '#000000' }}>
        <span>Hand-Crafted in Small Batches</span>
        <span>Worldwide Express Delivery</span>
        <span>Complimentary Samples with Every Order</span>
      </div>

      {/* Luxury Masonry Gallery */}
      <section className="visual-editorial">
        <div className="section-head-center">
          <p className="eyebrow">The Atelier Gallery</p>
          <h2>Visualizing the invisible.</h2>
        </div>

        <div className="masonry-gallery">
          {Array.from({ length: 27 }).map((_, i) => {
            const index = i + 1;
            const ext = index > 25 ? 'webp' : 'png';
            return (
              <motion.div 
                key={index}
                className="gallery-item"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: (i % 5) * 0.1 }}
                viewport={{ once: true }}
              >
                <img src={`/assets/perfumes/perfume-${index}.${ext}`} alt="Atelier Piece" loading="lazy" />
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="home-cta-section" style={{ padding: '120px 5vw', textAlign: 'center', background: '#faf9f6' }}>
        <button className="ghost" onClick={() => onNav('Fragrances')}>Begin your journey</button>
      </section>
    </div>
  )
}

export default HomePage
