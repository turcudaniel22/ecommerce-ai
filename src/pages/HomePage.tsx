import { motion, type Variants } from 'framer-motion'
import { useQuery } from '@tanstack/react-query'
import { api } from '../services/api'
import type { HomeSection } from '../types/backend'

type HomePageProps = {
  onNav: (item: string) => void
}

const cinematicEase = [0.16, 1, 0.3, 1] as const

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 1.2, ease: cinematicEase } 
  }
}

const staggerContainer: Variants = {
  visible: { transition: { staggerChildren: 0.2 } }
}

export function HomePage({ onNav }: HomePageProps) {
  // Fetch Dynamic Homepage Sections
  const { data: homeSections = [] } = useQuery<HomeSection[]>({
    queryKey: ['home-sections'],
    queryFn: async () => {
      const res = await api.get('/api/home/sections')
      return Array.isArray(res.data) ? res.data : []
    }
  })

  // Filter sections by type
  const hero = homeSections.find(s => s.sectionType === 'HERO')
  const galleryItems = homeSections.filter(s => s.sectionType === 'GALLERY')
  const testimonials = homeSections.filter(s => s.sectionType === 'TESTIMONIAL')
  const lifestyleItems = homeSections.filter(s => s.sectionType === 'LIFESTYLE')
  const branding = homeSections.find(s => s.sectionType === 'BRANDING')
  const scentProfile = homeSections.find(s => s.sectionType === 'PROFILE')

  return (
    <div className="luxury-homepage">
      
      {/* 1. HERO SECTION: STUNNING VISUAL APPEAL */}
      <section className="hp-hero">
        <div className="hp-hero-bg">
          {hero?.videoUrl ? (
            <video autoPlay muted loop playsInline className="hp-video">
              <source src={hero.videoUrl} type="video/mp4" />
            </video>
          ) : (
            <img src={hero?.mainImage || "/assets/perfumes/perfume-26.webp"} alt="Hero" className="hp-video" />
          )}
          <div className="hp-hero-overlay" />
        </div>
        
        <div className="hp-hero-content">
          <motion.div initial="hidden" animate="visible" variants={revealVariants}>
            <h1 className="hp-luxury-title">{hero?.title || "ARTISCENTIA"}</h1>
            <p className="hp-luxury-tagline">{hero?.subtitle || "Experience the Scent of Distinction"}</p>
            <div className="hp-hero-cta">
              <button className="gold-btn-hp" onClick={() => onNav('Fragrances')}>
                {hero?.buttonText || "Explore Collection"}
              </button>
            </div>
          </motion.div>
          
          {/* Subtle bottle placement */}
          <motion.div 
            className="hp-hero-bottle"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 1.5 }}
          >
            <img src={hero?.productThumbnail || "/assets/perfumes/perfume-1.png"} alt="Featured" />
          </motion.div>
        </div>
      </section>

      {/* 2. FEATURE SECTION: ICONS WHO WEAR THE PERFUME */}
      <section className="hp-feature-icons">
        <div className="section-head-center white-text">
          <p className="eyebrow-gold">As Worn By</p>
          <h2>The Icons</h2>
        </div>
        
        <motion.div 
          className="hp-icon-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {galleryItems.map((item) => (
            <motion.div key={item.id} className="hp-icon-card" variants={revealVariants}>
              <div className="hp-icon-img-wrap">
                <img src={item.mainImage} alt={item.subtitle} />
                <div className="hp-icon-quote">
                  <p>"{item.description}"</p>
                  <span>— {item.subtitle}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 3. LUXURY EXPERIENCE TESTIMONIALS */}
      <section className="hp-testimonials-carousel">
        <div className="carousel-inner">
          {testimonials.map((t) => (
            <div key={t.id} className="hp-testimonial-slide">
              <p className="hp-quote-text">"{t.description}"</p>
              <p className="hp-author-name">{t.subtitle}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. BRANDING AND EXCLUSIVITY */}
      <section className="hp-branding-exclusivity">
        <div className="hp-gold-callout">
          <p>{branding?.description || "A fragrance worn by the most iconic figures in the world of luxury"}</p>
        </div>
        <div className="hp-exclusivity-grid">
          <div className="ex-item">
            <span className="ex-icon">✧</span>
            <h4>Crafted by Master Perfumers</h4>
          </div>
          <div className="ex-item">
            <span className="ex-icon">✧</span>
            <h4>Limited Edition</h4>
          </div>
          <div className="ex-item">
            <span className="ex-icon">✧</span>
            <h4>Luxury Packaging</h4>
          </div>
        </div>
      </section>

      {/* 5. LIFESTYLE IMAGERY AND ATMOSPHERE */}
      <section className="hp-lifestyle-cinematic">
        <div className="lifestyle-grid">
          {lifestyleItems.map((item, idx) => (
            <motion.div 
              key={item.id} 
              className={`lifestyle-item ${idx === 0 ? 'large' : ''}`}
              initial={{ opacity: 0, scale: 1.05 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5 }}
            >
              <img src={item.mainImage} alt="Lifestyle" />
              <div className="lifestyle-overlay">
                <h3>{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 7. SCENT PROFILE AND EMOTIONAL CONNECTION */}
      <section className="hp-scent-profile">
        <div className="profile-split">
          <div className="profile-text">
            <p className="eyebrow-gold">The Experience</p>
            <h2>{scentProfile?.title || "Olfactory Poise"}</h2>
            <p>{scentProfile?.description || "A blend of rich florals and sensual musks designed to evoke power, sophistication, and timeless beauty."}</p>
            <div className="emotional-tags">
              <span>Confidence</span>
              <span>Sensuality</span>
              <span>Elegance</span>
            </div>
          </div>
          <div className="profile-visual">
            <img src={scentProfile?.mainImage || "/assets/perfumes/perfume-10.png"} alt="Experience" />
          </div>
        </div>
      </section>

      <style>{`
        .luxury-homepage { 
          background: #ffffff; 
          color: #111111; 
          font-family: 'Inter', sans-serif;
          overflow-x: hidden;
        }

        .eyebrow-gold {
          text-transform: uppercase;
          letter-spacing: 5px;
          color: #d4af37;
          font-size: 12px;
          font-weight: 600;
          margin-bottom: 15px;
        }

        /* Hero */
        .hp-hero { height: 100vh; position: relative; display: flex; align-items: center; padding: 0 10vw; margin-top: -130px; background: #ffffff; }
        .hp-hero-bg { position: absolute; inset: 0; z-index: 0; }
        .hp-video { width: 100%; height: 100%; object-fit: cover; }
        .hp-hero-overlay { position: absolute; inset: 0; background: linear-gradient(to right, rgba(255,255,255,0.7), rgba(255,255,255,0.1)); }
        .hp-hero-content { position: relative; z-index: 2; max-width: 800px; display: flex; align-items: center; gap: 50px; }
        .hp-luxury-title { font-family: 'Playfair Display', serif; font-size: 8rem; margin: 0; line-height: 1; color: #000; }
        .hp-luxury-tagline { font-family: 'Playfair Display', serif; font-style: italic; font-size: 24px; color: #d4af37; margin: 20px 0 40px; }
        .hp-hero-bottle img { height: 400px; filter: drop-shadow(0 10px 40px rgba(0,0,0,0.1)); }

        .gold-btn-hp {
          background: #000000; color: #ffffff; border: none; padding: 20px 50px;
          font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 3px;
          cursor: pointer; transition: 0.4s;
        }
        .gold-btn-hp:hover { background: #d4af37; color: #000; transform: translateY(-5px); box-shadow: 0 15px 30px rgba(212,175,55,0.2); }

        /* Icon Grid */
        .hp-feature-icons { padding: 120px 5vw; background: #ffffff; }
        .section-head-center h2 { color: #000; }
        .hp-icon-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px; margin-top: 60px; }
        .hp-icon-card { position: relative; overflow: hidden; aspect-ratio: 3/4; border: 1px solid #f0f0f0; }
        .hp-icon-img-wrap img { width: 100%; height: 100%; object-fit: cover; transition: 1.5s; }
        .hp-icon-card:hover img { transform: scale(1.1); }
        .hp-icon-quote { position: absolute; inset: 0; background: rgba(255,255,255,0.9); display: flex; flex-direction: column; justify-content: center; padding: 40px; opacity: 0; transition: 0.5s; color: #000; }
        .hp-icon-card:hover .hp-icon-quote { opacity: 1; }
        .hp-icon-quote p { font-family: 'Playfair Display', serif; font-size: 20px; font-style: italic; }

        /* Testimonials */
        .hp-testimonials-carousel { padding: 100px 10vw; background: #fafafa; text-align: center; border-top: 1px solid #f0f0f0; border-bottom: 1px solid #f0f0f0; }
        .hp-quote-text { font-family: 'Playfair Display', serif; font-size: 32px; max-width: 900px; margin: 0 auto 30px; color: #000; }
        .hp-author-name { color: #d4af37; text-transform: uppercase; letter-spacing: 3px; font-size: 12px; }

        /* Branding */
        .hp-branding-exclusivity { padding: 80px 10vw; text-align: center; background: #fff; }
        .hp-gold-callout { border: 1px solid #d4af37; padding: 30px; display: inline-block; margin-bottom: 60px; max-width: 600px; color: #000; }
        .hp-exclusivity-grid { display: flex; justify-content: center; gap: 80px; }
        .ex-item { color: #000; }
        .ex-item h4 { font-size: 12px; text-transform: uppercase; letter-spacing: 2px; margin-top: 15px; }

        /* Lifestyle */
        .hp-lifestyle-cinematic { padding: 100px 0; background: #fff; }
        .lifestyle-grid { display: grid; grid-template-columns: 2fr 1fr 1fr; grid-auto-rows: 400px; gap: 10px; }
        .lifestyle-item { position: relative; overflow: hidden; }
        .lifestyle-item img { width: 100%; height: 100%; object-fit: cover; }
        .lifestyle-overlay { position: absolute; inset: 0; background: rgba(0,0,0,0.2); display: flex; align-items: flex-end; padding: 30px; color: #fff; }

        /* VIP */
        .hp-vip-cta { padding: 150px 10vw; background: #fafafa; text-align: center; border-top: 1px solid #f0f0f0; color: #000; }
        .vip-form { margin-top: 40px; display: flex; justify-content: center; gap: 10px; }
        .vip-form input { background: #fff; border: 1px solid #ddd; padding: 20px; width: 300px; color: #000; }

        /* Scent Profile */
        .hp-scent-profile { padding: 120px 10vw; background: #fff; }
        .profile-split { display: grid; grid-template-columns: 1fr 1fr; gap: 100px; align-items: center; }
        .profile-text h2 { color: #000; }
        .emotional-tags { display: flex; gap: 20px; margin-top: 40px; }
        .emotional-tags span { border: 1px solid #d4af37; padding: 10px 25px; font-size: 11px; text-transform: uppercase; color: #d4af37; }
        .profile-visual img { width: 100%; filter: drop-shadow(0 10px 40px rgba(0,0,0,0.1)); }

        @media (max-width: 1000px) {
          .hp-luxury-title { font-size: 4rem; }
          .hp-hero-content { flex-direction: column; text-align: center; }
          .hp-hero-bottle img { height: 250px; }
          .lifestyle-grid { grid-template-columns: 1fr; }
          .profile-split { grid-template-columns: 1fr; }
          .hp-exclusivity-grid { flex-direction: column; gap: 40px; }
        }
      `}</style>
    </div>
  )
}

export default HomePage
