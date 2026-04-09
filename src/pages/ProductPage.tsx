import { useEffect, useState } from 'react'
import type { Product } from '../features/products/productsApi'
import '../styles/ProductPage.css'

type ProductPageProps = {
  product: Product
  sellingPrice: number
  mrpPrice: number
  hasDiscount: boolean
  stockLabel: string
  onAction: (message: string) => void
  onAddToCart: (product: Product) => void
  onBackToShop: () => void
  onGoToCart: () => void
}

function ProductPage({
  product,
  sellingPrice,
  mrpPrice,
  hasDiscount,
  stockLabel,
  onAction,
  onAddToCart,
  onBackToShop,
  onGoToCart
}: ProductPageProps) {
  const [activeSection, setActiveSection] = useState<string | null>('description');
  const [selectedSize, setSelectedSize] = useState<string>('50ml');
  
  useEffect(() => {
    window.scrollTo(0, 0);
    if (product.size) {
      setSelectedSize(product.size);
    }
  }, [product]);

  const fc = product.fullCard;
  const fcImages = product.fullCardImages || [];
  
  const allImages = product.images && product.images.length > 0 ? product.images : [product.image];
  const mainImage = allImages[0];
  const galleryImages = allImages.length > 1 
    ? [...new Set([...allImages.slice(1), ...fcImages])] 
    : fcImages;

  const toggleSection = (section: string) => {
    setActiveSection(activeSection === section ? null : section);
  };

  const handleAddToCartClick = () => {
    onAddToCart({ ...product, size: selectedSize });
  };

  const isYouTube = (url: string) => url.includes('youtube.com') || url.includes('youtu.be');
  const getYouTubeEmbed = (url: string) => {
    let id = '';
    if (url.includes('v=')) {
      id = url.split('v=')[1].split('&')[0];
    } else {
      id = url.split('/').pop() || '';
    }
    return `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&controls=0&loop=1&playlist=${id}&rel=0&modestbranding=1`;
  };

  return (
    <section className="modern-product-page">
      {/* 1. MINIMAL NAV */}
      <div className="pp-nav-bar">
        <button className="pp-ghost-btn" onClick={onBackToShop}>
          <span className="arrow">←</span> Back to shop
        </button>
        <button className="pp-ghost-btn" onClick={onGoToCart}>
          Cart
        </button>
      </div>

      {/* 2. MAIN BUYING SECTION */}
      <div className="pp-hero-section">
        <div className="pp-hero-media">
          <img src={mainImage} alt={product.name} className="pp-main-image" />
        </div>
        
        <div className="pp-hero-info">
          <div className="pp-info-sticky">
            <div className="pp-rating">
              <span className="stars">★★★★★</span>
            </div>
            <span className="pp-category-tag">{fc?.eyebrow || product.category}</span>
            <h1 className="pp-product-title">{product.name}</h1>
            
            <div className="pp-price-wrapper">
              <span className="pp-selling-price">€{sellingPrice.toFixed(2)} EUR</span>
              {hasDiscount && <span className="pp-mrp-price">€{mrpPrice.toFixed(2)}</span>}
            </div>
            <p className="pp-tax-label">Tax included.</p>

            <div className="pp-story-text-inline">
              <p className="pp-section-eyebrow">Composition</p>
              <h2 className="pp-section-title">{fc?.headline || 'Signature Scent'}</h2>
              <p className="pp-story-body">{fc?.houseInsight || product.description}</p>
              <ul className="traits">
                <li>Gourmand</li>
                <li>Creamy</li>
                <li>Surprising</li>
                <li>Intense</li>
              </ul>
            </div>
            
            <div className="pp-size-selector">
              <p className="label">Size: {selectedSize}</p>
              <div className="size-options">
                <button 
                  className={`size-btn ${selectedSize === '10ml' ? 'active' : ''}`}
                  onClick={() => setSelectedSize('10ml')}
                >
                  10ml
                </button>
                <button 
                  className={`size-btn ${selectedSize === '50ml' ? 'active' : ''}`}
                  onClick={() => setSelectedSize('50ml')}
                >
                  50ml
                </button>
                <button 
                  className={`size-btn ${selectedSize === '100ml' ? 'active' : ''}`}
                  onClick={() => setSelectedSize('100ml')}
                >
                  100ml
                </button>
              </div>
            </div>

            <div className="pp-actions">
              <button className="pp-primary-btn" onClick={handleAddToCartClick}>
                --ADD TO CART--
              </button>
            </div>

            <div className="pp-trust-badges">
              <div className="badge">
                <span className="icon">🎁</span>
                <p>Free Samples</p>
              </div>
              <div className="badge">
                <span className="icon">🚚</span>
                <p>Shipping</p>
              </div>
              <div className="badge">
                <span className="icon">🛡️</span>
                <p>Secure</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. SCENT PROFILE SECTION (OLFACTIVE PYRAMID) */}
      {(fc?.topNotes || fc?.heartNotes || fc?.baseNotes) && (
        <div className="pp-scent-profile">
          <p className="pp-section-eyebrow">The Scent</p>
          <h2 className="pp-section-title">Olfactory Pyramid</h2>
          <div className="pp-pyramid">
            <div className="pp-pyramid-tier">
              <h3>Top Notes</h3>
              <p>{fc.topNotes || 'Vibrant and energetic opening'}</p>
            </div>
            <div className="pp-pyramid-tier">
              <h3>Heart Notes</h3>
              <p>{fc.heartNotes || 'The soul of the fragrance'}</p>
            </div>
            <div className="pp-pyramid-tier">
              <h3>Base Notes</h3>
              <p>{fc.baseNotes || 'A lasting, luxurious trail'}</p>
            </div>
          </div>
        </div>
      )}

      {/* 4. THE STORY SECTION */}
      <div className="pp-product-story">
        <div className="pp-story-grid">
          <div className="pp-story-text">
            <p className="pp-section-eyebrow">The Ritual</p>
            <h2 className="pp-section-title">How to Wear</h2>
            <p className="pp-story-body">{fc?.wearingRitual || 'Mist onto pulse points—wrists, neck, and behind the ears—allowing the fragrance to develop naturally with your body heat.'}</p>
            <div className="traits-minimal">
               <span>Artisanal</span>
               <span>•</span>
               <span>Rare Essences</span>
               <span>•</span>
               <span>Handcrafted</span>
            </div>
          </div>
          <div className="pp-story-img">
             {fc?.videoUrl ? (
                <div className="pp-video-wrapper">
                  {isYouTube(fc.videoUrl) ? (
                    <iframe
                      src={getYouTubeEmbed(fc.videoUrl)}
                      className="pp-hero-video"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <video src={fc.videoUrl} poster={fc.videoThumbnail} autoPlay muted loop playsInline className="pp-hero-video" />
                  )}
                </div>
             ) : (
               <img src={mainImage} alt="Story" />
             )}
          </div>
        </div>
      </div>

      {/* 5. ALTERNATING STORY GALLERY */}
      {galleryImages.length > 0 && (
        <div className="pp-story-sequence">
          {galleryImages.map((img, idx) => (
            <div key={idx} className={`pp-sequence-row ${idx % 2 === 1 ? 'reverse' : ''}`}>
              <div className="pp-sequence-media">
                <img src={img} alt={`Detail ${idx}`} />
              </div>
              <div className="pp-sequence-text">
                <div className="pp-sequence-content">
                  <p className="pp-section-eyebrow">The Details</p>
                  <h2 className="pp-sequence-title">Exquisite Craftsmanship</h2>
                  <p className="pp-sequence-body">
                    Every curve of the bottle and every note of the essence is designed to evoke a sense of 
                    timeless luxury. Discover the meticulous attention to detail that defines our collection.
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      
      <div className="pp-footer-spacer" />
    </section>
  )
}

export default ProductPage
