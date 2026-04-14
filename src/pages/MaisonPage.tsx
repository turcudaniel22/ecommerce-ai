import { motion, type Variants } from 'framer-motion'
import { useQuery } from '@tanstack/react-query'
import { api } from '../services/api'
import type { MaisonSection, ProductDTO } from '../types/backend'
import { useRef, useState } from 'react'
import { mapBackendToProduct } from '../features/products/productsApi'
import type { Product } from '../features/products/productsApi'

type MaisonPageProps = {
  onShop: () => void
  onSupport: () => void
  onViewProduct: (product: Product) => void
}

const revealVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } 
  }
} satisfies Variants

const staggerContainer = {
  visible: {
    transition: {
      staggerChildren: 0.2
    }
  }
} satisfies Variants

function MaisonPage({ onShop, onSupport, onViewProduct }: MaisonPageProps) {
  const containerRef = useRef(null)
  const [isHeroHovered, setIsHeroHovered] = useState(false)
  const [isEditorialHovered, setIsEditorialHovered] = useState(false)
  
  const { data: sections = [] } = useQuery<MaisonSection[]>({
    queryKey: ['maison-sections'],
    queryFn: async () => {
      const res = await api.get('/api/maison/sections')
      return Array.isArray(res.data) ? res.data : []
    }
  })

  const { data: featuredProducts = [] } = useQuery<ProductDTO[]>({
    queryKey: ['admin', 'products', 'featured-maison'],
    queryFn: async () => {
      const res = await api.get('/api/public/products', { params: { size: 1 } })
      return res.data?.content || []
    }
  })

  const heroProduct = featuredProducts[0];
  const heroContent = sections.find(s => s.sectionType === 'HERO') || {
    title: "Artiscentia Essence",
    description: "Indulge in the Essence of Elegance",
    buttonText: "Limited Edition",
    image: "/assets/perfumes/perfume-26.webp"
  };

  return (
    <div className="maison-opulence-page" ref={containerRef}>
      
      {/* REVERTED TO: SPLIT HERO WITH HOVER EXPANSION */}
      <section 
        className={`opulence-hero ${isHeroHovered ? 'is-expanded' : ''}`}
        onMouseEnter={() => setIsHeroHovered(true)}
        onMouseLeave={() => setIsHeroHovered(false)}
      >
        <div className="hero-gradient-bg" />
        
        <div className="hero-split-layout">
          <motion.div 
            className="hero-content-area"
            initial="hidden"
            animate="visible"
            variants={revealVariants}
          >
            <p className="luxury-eyebrow-gold">{heroContent.buttonText}</p>
            <h1 className={`luxury-serif-title ${isHeroHovered ? 'text-white' : ''}`}>{heroContent.title}</h1>
            <p className={`luxury-tagline ${isHeroHovered ? 'text-white' : ''}`}>“{heroContent.description}”</p>
            
            <div className="hero-cta-wrap">
              <button 
                className="gold-buy-btn" 
                onClick={(e) => {
                  e.stopPropagation();
                  if (heroProduct) onViewProduct(mapBackendToProduct(heroProduct));
                }}
              >
                Shop Now — €{heroProduct?.sellingPrice || '—'}
              </button>
              <button className={`ghost-white-btn ${isHeroHovered ? 'border-white' : ''}`} onClick={onShop}>The Collection</button>
              <button className={`ghost-white-btn ${isHeroHovered ? 'border-white' : ''}`} onClick={onSupport}>Concierge</button>
            </div>
          </motion.div>

          <motion.div 
            className="hero-visual-area"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
          >
            <div className="bottle-lighting-effect" />
            <img 
              src={heroProduct?.images?.[0] || heroContent.image} 
              alt="Signature Scent" 
              className="hero-bottle-img"
            />
          </motion.div>
        </div>
        <div className="hero-dark-overlay" />
      </section>

      {/* 2. MIDDLE SECTION: KEY SELLING POINTS */}
      <section className="luxury-selling-points">
        <motion.div className="points-grid" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <motion.div className="point-item" variants={revealVariants}>
            <div className="point-icon-wrap">✧</div>
            <h4>Signature Scent</h4>
            <p>A unique architectural composition of rare botanicals.</p>
          </motion.div>
          <motion.div className="point-item" variants={revealVariants}>
            <div className="point-icon-wrap">✧</div>
            <h4>Premium Quality</h4>
            <p>Matured for 12 months in the darkness of our atelier.</p>
          </motion.div>
          <motion.div className="point-item" variants={revealVariants}>
            <div className="point-icon-wrap">✧</div>
            <h4>Limited Edition</h4>
            <p>Numbered crystal bottles, never to be reproduced.</p>
          </motion.div>
        </motion.div>
      </section>

      {/* 3. PRODUCT STORY: VISUAL TEXTURE WITH HOVER EXPANSION */}
      <section 
        className={`maison-story-texture ${isEditorialHovered ? 'is-expanded' : ''}`}
        onMouseEnter={() => setIsEditorialHovered(true)}
        onMouseLeave={() => setIsEditorialHovered(false)}
      >
        <div className="editorial-bg-visual">
           <img src="/assets/perfumes/perfume-5.png" alt="Inspiration" className="editorial-expanding-img" />
           <div className="editorial-dark-overlay" />
        </div>
        <div className="editorial-container">
          <motion.div className="editorial-text" initial="hidden" whileInView="visible" variants={revealVariants}>
            <p className={`eyebrow ${isEditorialHovered ? 'text-gold' : ''}`}>The Inspiration</p>
            <h2 className={`serif ${isEditorialHovered ? 'text-white' : ''}`}>Crafted by Master Perfumers</h2>
            <p className={`body-text-luxury ${isEditorialHovered ? 'text-white' : ''}`}>
              Every drop of Artiscentia is a dialogue between nature and time.
            </p>
            <div className={`signature-mark ${isEditorialHovered ? 'border-white text-white' : ''}`}>Maison Artiscentia</div>
          </motion.div>
        </div>
      </section>

      {/* 4. BOTTOM SECTION: TESTIMONIALS */}
      <section className="maison-testimonials">
        <div className="section-head-center">
          <p className="eyebrow">The Discerning</p>
          <h2>Global Appraisals</h2>
        </div>
        <div className="testimonials-wrap">
          <div className="quote-card"><p className="quote">"An olfactive masterpiece."</p><p className="author">— Julian V.</p></div>
          <div className="quote-card"><p className="quote">"History of elegance."</p><p className="author">— Elena R.</p></div>
        </div>
      </section>

      <style>{`
        .maison-opulence-page { background: #fff; color: #111; overflow-x: hidden; }
        
        .opulence-hero {
          min-height: 100vh; position: relative; display: flex; align-items: center;
          margin-top: -100px; transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .hero-gradient-bg { position: absolute; inset: 0; background: #fff; z-index: 0; pointer-events: none; }
        
        .hero-split-layout {
          display: grid; grid-template-columns: 1fr 1.2fr; width: 100%;
          position: relative; z-index: 1; transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .opulence-hero.is-expanded .hero-split-layout { grid-template-columns: 1fr; }
        
        .hero-visual-area { display: flex; justify-content: center; align-items: center; position: relative; pointer-events: none; }
        .opulence-hero.is-expanded .hero-visual-area { position: absolute; inset: 0; z-index: 0; }
        
        .hero-bottle-img { height: 60vh; object-fit: contain; filter: drop-shadow(0 20px 50px rgba(0,0,0,0.05)); transition: all 1s ease; }
        .opulence-hero.is-expanded .hero-bottle-img { height: 80vh; transform: scale(1.1); opacity: 0.8; }
        
        .hero-content-area {
          padding: 10vw 5vw; display: flex; flex-direction: column; justify-content: center;
          position: relative; z-index: 50; pointer-events: auto !important;
        }
        .opulence-hero.is-expanded .hero-content-area { align-items: center; text-align: center; }
        
        .hero-dark-overlay {
          position: absolute; inset: 0; background: rgba(255,255,255,0.85);
          opacity: 0; transition: opacity 0.8s ease; z-index: 5; pointer-events: none;
        }
        .opulence-hero.is-expanded .hero-dark-overlay { opacity: 0.4; }

        .luxury-serif-title { font-family: serif; font-size: clamp(3rem, 10vw, 7rem); line-height: 0.9; margin: 20px 0; }
        .luxury-tagline { font-family: serif; font-style: italic; font-size: 20px; color: #d4af37; margin-bottom: 40px; }
        .luxury-eyebrow-gold { text-transform: uppercase; letter-spacing: 5px; font-size: 12px; color: #d4af37; font-weight: 600; }

        .gold-buy-btn, .ghost-white-btn {
          background-color: white !important; color: black !important; border: 2px solid black !important;
          padding: 15px 30px !important; font-size: 16px !important; text-transform: uppercase;
          letter-spacing: 2px; cursor: pointer; transition: all 0.3s ease !important;
          position: relative; z-index: 100; pointer-events: auto;
        }
        .gold-buy-btn:hover, .ghost-white-btn:hover {
          background-color: black !important; color: white !important; transform: translateY(-3px); z-index: 999 !important;
        }

        .hero-cta-wrap { display: flex; gap: 20px; }
        .luxury-selling-points { padding: 100px 10vw; background: #fff; border-top: 1px solid #f0f0f0; }
        .points-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 60px; }
        .point-item { text-align: center; }
        .point-icon-wrap { color: #d4af37; font-size: 24px; margin-bottom: 20px; }

        .maison-story-texture {
          background: #fdfbf7; padding: 150px 10vw; position: relative; overflow: hidden;
          transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1); min-height: 60vh;
          display: flex; align-items: center; justify-content: center;
        }
        .editorial-bg-visual { position: absolute; width: 30px; height: 30px; overflow: hidden; transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1); z-index: 0; opacity: 0.1; }
        .maison-story-texture.is-expanded .editorial-bg-visual { width: 100%; height: 100%; opacity: 1; }
        .editorial-expanding-img { width: 100%; height: 100%; object-fit: cover; }
        .editorial-dark-overlay { position: absolute; inset: 0; background: rgba(255,255,255,0.7); opacity: 0; transition: opacity 0.8s ease; }
        .maison-story-texture.is-expanded .editorial-dark-overlay { opacity: 1; }
        
        .editorial-container { position: relative; z-index: 1; text-align: center; }
        .text-gold { color: #d4af37 !important; }
        .text-white { color: #111 !important; }
        
        .maison-testimonials { padding: 100px 10vw; text-align: center; }
        .testimonials-wrap { display: flex; gap: 20px; margin-top: 50px; }
        .quote-card { flex: 1; padding: 40px; background: #fafafa; border: 1px solid #f0f0f0; }

        @media (max-width: 1000px) {
          .hero-split-layout { grid-template-columns: 1fr; }
          .points-grid, .testimonials-wrap { grid-template-columns: 1fr; flex-direction: column; }
        }
      `}</style>
    </div>
  )
}

export default MaisonPage
