import { motion } from 'framer-motion'
import { backgroundVideo } from '../features/products/productsApi'

type MaisonPageProps = {
  onShop: () => void
  onSupport: () => void
}

const revealVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.5, ease: [0.16, 1, 0.3, 1] } }
}

function MaisonPage({ onShop, onSupport }: MaisonPageProps) {
  return (
    <div className="maison-editorial-container">
      {/* ACT I: THE CINEMATIC ENTRANCE */}
      <section className="maison-hero-entrance full-width" style={{ marginTop: '-100px' }}>
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          className="maison-bg-video"
          preload="none"
          poster="/assets/perfumes/perfume-26.webp"
        >
          <source src={backgroundVideo} type="video/mp4" />
        </video>
        <div className="maison-overlay-gold" />
        <div className="maison-hero-content">
          <motion.p initial="hidden" animate="visible" variants={revealVariants} className="eyebrow" style={{ color: '#fff' }}>The Private Maison</motion.p>
          <motion.h1 initial="hidden" animate="visible" variants={revealVariants} style={{ color: '#fff' }}>Scentia Atelier</motion.h1>
          <motion.div initial="hidden" animate="visible" variants={revealVariants} transition={{ delay: 0.5 }}>
            <button className="solid light" onClick={onShop} style={{ background: '#fff', color: '#000' }}>Enter Collection</button>
          </motion.div>
        </div>
      </section>

      {/* ACT II: THE MANIFESTO */}
      <section className="maison-manifesto-centered">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={revealVariants} className="manifesto-wrap">
          <p className="eyebrow">Visual Philosophy</p>
          <h2 className="serif">Time is the most precious ingredient.</h2>
          <p className="lede">
            At Maison Scentia, we do not chase trends. We prioritize the slow evolution of a fragrance, allowing every rare essence the time it needs to find its perfect resonance.
          </p>
          <div className="manifesto-divider" />
        </motion.div>
      </section>

      {/* ACT III: THE CRAFT (Editorial Duo) */}
      <section className="maison-craft-split">
        <div className="craft-image-area">
          <picture>
            <source srcSet="/assets/perfumes/perfume-26.webp" type="image/webp" />
            <img 
              src="/assets/perfumes/perfume-5.png" 
              alt="Atelier Craft" 
              width={800}
              height={1000}
              loading="lazy"
              decoding="async"
            />
          </picture>
        </div>
        <div className="craft-text-area">
          <p className="eyebrow">The Atelier</p>
          <h3>A legacy of artisanal extraction and sculptural design.</h3>
          <p className="mini">
            From our hand-blown crystal stoppers to the meticulous selection of noble raw materials, every detail is edited with discipline and restraint.
          </p>
          <button className="underline-btn" onClick={onShop}>View the craft</button>
        </div>
      </section>

      {/* ACT IV: THE STANDARDS (Discovery Grid) */}
      <section className="maison-standards-grid">
        <div className="section-head-center">
          <p className="eyebrow">House Rhythm</p>
          <h2>The Atelier Standards</h2>
        </div>
        <div className="standards-container">
          {atelierStandards.map((item, index) => (
            <motion.div 
              key={item.title} 
              className="standard-card"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={revealVariants}
              transition={{ delay: index * 0.2 }}
            >
              <span className="standard-number">{String(index + 1).padStart(2, '0')}</span>
              <h4>{item.title}</h4>
              <p className="mini">{item.copy}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ACT V: THE APPOINTMENT */}
      <section className="maison-closing-visual" style={{ backgroundImage: 'url(/assets/perfumes/perfume-19.png)' }}>
        <div className="closing-content">
          <p className="eyebrow" style={{ color: '#fff' }}>Private Concierge</p>
          <h2 style={{ color: '#fff' }}>Tailored assistance for the discerning collector.</h2>
          <button className="solid" style={{ background: '#fff', color: '#000' }} onClick={onSupport}>Speak to Concierge</button>
        </div>
      </section>
    </div>
  )
}

const atelierStandards = [
  { title: 'Noble Sourcing', copy: 'Materials chosen for clarity on skin, reliable provenance, and consistent performance.' },
  { title: 'Hard Editing', copy: 'The brief is edited until each formula lands as a signature, not a crowded note pyramid.' },
  { title: 'The Resting Period', copy: 'Accords are allowed to rest before we sign off on the final texture and dry-down.' },
  { title: 'Object Presentation', copy: 'Packaging and naming are treated as part of the olfactory experience.' }
]

export default MaisonPage
