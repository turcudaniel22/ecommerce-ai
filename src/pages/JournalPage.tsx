import { motion, type Variants } from 'framer-motion'

type JournalPageProps = {
  onExploreCollection: () => void
}

const cinematicEase = [0.16, 1, 0.3, 1] as const

const textReveal: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 1.8, ease: cinematicEase } 
  }
}

const sideRevealLeft: Variants = {
  hidden: { opacity: 0, x: -50 },
  visible: { 
    opacity: 1, 
    x: 0, 
    transition: { duration: 1.5, ease: cinematicEase } 
  }
}

const sideRevealRight: Variants = {
  hidden: { opacity: 0, x: 50 },
  visible: { 
    opacity: 1, 
    x: 0, 
    transition: { duration: 1.5, ease: cinematicEase } 
  }
}

const staggeredContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.4
    }
  }
}

function JournalPage({ onExploreCollection }: JournalPageProps) {
  return (
    <article className="journal-view-editorial">
      {/* Editorial Header */}
      <motion.header 
        initial="hidden"
        animate="visible"
        variants={textReveal}
        style={{ textAlign: 'center', marginBottom: '150px' }}
      >
        <p className="eyebrow" style={{ letterSpacing: '8px' }}>Atelier Report • Spring 2026</p>
        <h1 className="serif" style={{ fontSize: 'clamp(2.5rem, 8vw, 6rem)', marginTop: '2rem' }}>The Artiscentia Manuscript</h1>
        <div className="manifesto-divider" style={{ margin: '3rem auto' }} />
        <div style={{ color: 'var(--text-muted)', fontSize: '11px', letterSpacing: '3px' }}>A PRIVATE PUBLICATION FOR THE DISCERNING COLLECTOR</div>
      </motion.header>

      {/* Intro Narrative */}
      <div className="journal-body-clean" style={{ maxWidth: '900px', margin: '0 auto' }}>
        
        <motion.p 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={textReveal}
          style={{ fontSize: '1.6rem', lineHeight: '1.8', marginBottom: '120px', textAlign: 'center', color: 'var(--text-primary)', fontStyle: 'italic' }}
        >
          "To understand a fragrance is to understand the geography of its origin and the patience of its creator."
        </motion.p>

        {/* Chapter 1: The Raw Materials */}
        <motion.section 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggeredContainer}
          style={{ margin: '150px 0' }}
        >
          <motion.div className="chapter-label" variants={sideRevealLeft}>Chapter I</motion.div>
          <motion.h2 variants={textReveal} style={{ textAlign: 'left', marginBottom: '50px' }}>The Rare Materials</motion.h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '80px' }}>
            <motion.div variants={sideRevealLeft}>
              <h4 className="eyebrow" style={{ color: 'var(--text-primary)' }}>Centifolia Rose</h4>
              <p className="mini">Our roses are harvested at dawn in May, when the fragrance is at its most luminous. It takes three hundred thousand petals to produce a single kilogram of absolute. This density is the heart of our extraits.</p>
            </motion.div>
            <motion.div variants={sideRevealRight}>
              <h4 className="eyebrow" style={{ color: 'var(--text-primary)' }}>Mysore Sandalwood</h4>
              <p className="mini">We source only from aged trees that have matured for over thirty years. This patience results in a creamy, lactonic wood profile that provides an unbreakable foundation for the Artiscentia sillage.</p>
            </motion.div>
          </div>
        </motion.section>

        {/* Chapter 2: The Olfactory Architecture */}
        <motion.section 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggeredContainer}
          style={{ margin: '150px 0' }}
        >
          <motion.div className="chapter-label" variants={sideRevealLeft}>Chapter II</motion.div>
          <motion.h2 variants={textReveal} style={{ textAlign: 'left' }}>The Architecture of Essence</motion.h2>
          <motion.p variants={textReveal} style={{ fontSize: '1.2rem', marginBottom: '40px' }}>
            A Artiscentia creation is built in three distinct tiers of temporal experience.
          </motion.p>
          <div className="architecture-grid" style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
            <motion.div variants={textReveal} className="arch-tier" style={{ borderLeft: '2px solid var(--accent-gold)', paddingLeft: '2rem' }}>
              <span className="eyebrow">The Radiant Opening</span>
              <p className="mini">A sharp, crystalline introduction of Bergamot and Mandarin. This is the "hook"—the initial olfactory impression that frames the story.</p>
            </motion.div>
            <motion.div variants={textReveal} className="arch-tier" style={{ borderLeft: '2px solid var(--accent-gold)', paddingLeft: '2rem' }}>
              <span className="eyebrow">The Resonant Heart</span>
              <p className="mini">A complex arrangement of Jasmine and Orris. This tier carries the volume and personality, sustaining the fragrance through the peak hours of the day.</p>
            </motion.div>
            <motion.div variants={textReveal} className="arch-tier" style={{ borderLeft: '2px solid var(--accent-gold)', paddingLeft: '2rem' }}>
              <span className="eyebrow">The Enduring Base</span>
              <p className="mini">Ethically sourced Ambergris and rare resins. This is the memory—the part of the extrait that anchors itself to the skin and lives for days.</p>
            </motion.div>
          </div>
        </motion.section>

        {/* Chapter 3: The Alchemy of Extraction */}
        <motion.section 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggeredContainer}
          style={{ margin: '150px 0' }}
        >
          <motion.div className="chapter-label" variants={sideRevealLeft}>Chapter III</motion.div>
          <motion.h2 variants={textReveal} style={{ textAlign: 'left', marginBottom: '50px' }}>The Alchemy of Extraction</motion.h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px' }}>
            <motion.div variants={textReveal} style={{ background: '#fcfcfc', padding: '2.5rem', border: '1px solid #eee' }}>
              <h4 className="eyebrow">Steam Distillation</h4>
              <p className="mini">A traditional process where steam passes through raw materials, carrying volatile oils to a condenser. Used for our most delicate florals to preserve their airy character.</p>
            </motion.div>
            <motion.div variants={textReveal} style={{ background: '#fcfcfc', padding: '2.5rem', border: '1px solid #eee' }}>
              <h4 className="eyebrow">Molecular Distillation</h4>
              <p className="mini">A modern precision method that allows us to isolate specific molecules within an essence, removing heavy or unwanted facets to leave only the pure, luminous core.</p>
            </motion.div>
            <motion.div variants={textReveal} style={{ background: '#fcfcfc', padding: '2.5rem', border: '1px solid #eee' }}>
              <h4 className="eyebrow">CO2 Extraction</h4>
              <p className="mini">Using carbon dioxide in a supercritical state to extract aromatics at low temperatures, resulting in a profile that is indistinguishable from the living plant.</p>
            </motion.div>
          </div>
        </motion.section>

        {/* Callout */}
        <motion.div 
           initial="hidden"
           whileInView="visible"
           viewport={{ once: true }}
           variants={textReveal}
           style={{ textAlign: 'center', margin: '150px 0', padding: '6rem 0', background: '#faf9f6', border: '1px solid #f0f0f0' }}
        >
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" strokeWidth="1.5" style={{ marginBottom: '2rem' }}>
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
          <h2 className="serif" style={{ maxWidth: '600px', margin: '0 auto 2rem', fontSize: '2rem' }}>Scent is the most primitive form of memory.</h2>
          <p className="eyebrow">— The Artiscentia Manifesto</p>
        </motion.div>

        {/* Chapter 4: The Olfactory Memory */}
        <motion.section 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={textReveal}
          style={{ margin: '150px 0', textAlign: 'center' }}
        >
          <div className="chapter-label" style={{ margin: '0 auto 2rem' }}>Chapter IV</div>
          <h2 className="serif">The Olfactory Memory</h2>
          <p className="mini" style={{ maxWidth: '700px', margin: '0 auto 40px' }}>
            The limbic system—the part of the brain responsible for emotion and long-term memory—is directly connected to our olfactory sense. This is why a single spray of a Artiscentia extrait can transport you across decades. We design our fragrances to be "anchors"—sculpting invisible environments that define moments in time.
          </p>
          <div style={{ height: '1px', background: 'var(--accent-gold)', width: '100px', margin: '0 auto' }} />
        </motion.section>

        {/* Chapter 5: The Ritual of Application */}
        <motion.section 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggeredContainer}
          style={{ margin: '150px 0' }}
        >
          <motion.div className="chapter-label" variants={sideRevealLeft}>Chapter V</motion.div>
          <motion.h2 variants={textReveal} style={{ textAlign: 'left', marginBottom: '50px' }}>The Ritual of Application</motion.h2>
          <div className="ritual-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px' }}>
            <motion.div variants={sideRevealLeft}>
              <h4 className="eyebrow">The Pulse Points</h4>
              <p className="mini">Apply to areas where the heartbeat is closest to the skin: the inner wrists, the base of the throat, and behind the ears. The heat of your body will act as a natural diffuser, releasing the extrait throughout the day.</p>
            </motion.div>
            <motion.div variants={sideRevealRight}>
              <h4 className="eyebrow">The Walk-Through</h4>
              <p className="mini">For a more atmospheric presence, mist the air in front of you and walk through the cloud. This allows the fragrance to settle evenly on your hair and garments, creating a subtle, 360-degree sillage.</p>
            </motion.div>
          </div>
        </motion.section>

        {/* Final Chapter: The Sillage */}
        <motion.section 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={textReveal}
          style={{ margin: '150px 0', textAlign: 'center' }}
        >
          <div className="chapter-label" style={{ margin: '0 auto 2rem' }}>Epilogue</div>
          <h2 className="serif">The Signature Sillage</h2>
          <p className="lede" style={{ margin: '0 auto 50px' }}>
            True luxury is not loud. It is a quiet presence that lingers—a scent that defines a room without ever overwhelming it. This is the Artiscentia signature.
          </p>
          <button className="solid" type="button" onClick={onExploreCollection} style={{ padding: '1.8rem 5rem' }}>
            Enter the Atelier
          </button>
        </motion.section>
      </div>
    </article>
  )
}

export default JournalPage
